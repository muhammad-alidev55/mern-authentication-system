import ErrorHandler, {
  errorMiddleware,
} from "../middlewares/error.middleware.js";
import userModle from "../models/user.model.js";
import catchAsyncError from "../middlewares/catchAsyncError.js";
import { sendEmail } from "../utils/sendEmail.js";
import { sendToken } from "../utils/sendToken.js";
import crypto from "crypto";

const registerUser = catchAsyncError(async (req, res, next) => {
  const { name, email, password, phone, verificationMethod } = req.body;

  if (!name || !email || !password || !phone) {
    throw new ErrorHandler("All fields are required.", 400);
  }

  const validatePhoneNumber = (phone) => {
    const phoneRegex = /^\+923[0-9]{9}$/;
    return phoneRegex.test(phone);
  };

  if (!validatePhoneNumber(phone)) {
    throw new ErrorHandler("Invalid Phone Number", 400);
  }

  const isUserExist = await userModle.findOne({
    $or: [
      { email, accountVerified: true },
      { phone, accountVerified: true },
    ],
  });

  if (isUserExist) {
    throw new ErrorHandler(
      "Phone or Email is already exist. Try with another.",
      400,
    );
  }

  const userRegisterAttempts = await userModle.find({
    $or: [
      { email, accountVerified: false },
      { phone, accountVerified: false },
    ],
  });

  if (userRegisterAttempts.length >= 3) {
    throw new ErrorHandler(
      "You reached the maximum (3) limits. Please Try Again later.",
      400,
    );
  }

  const user = await userModle.create({
    name,
    email,
    password,
    phone,
    accountVerified: false,
  });

  const verificationCode = user.generateVerificationCode();
  await user.save();
  await sendVerificationCode(
    verificationMethod,
    verificationCode,
    phone,
    email,
    res,
    user.name,
  );
});

async function sendVerificationCode(
  verificationMethod,
  verificationCode,
  phone,
  email,
  res,
  userName,
) {
  try {
    if (verificationMethod == "email") {
      const message = generateEmailTemplate(verificationCode, userName);
      await sendEmail({ email, subject: "Your Verification Code", message });
    } else {
      throw new ErrorHandler("Missing Verification Method");
    }

    res.status(200).json({
      success: true,
      message: "Verification code sent successfully.",
    });
  } catch (err) {
    console.log("Error is: ", err);
    res.status(500).json({
      success: false,
      message: "Failed to send verification code.",
    });
  }
}

function generateEmailTemplate(verificationCode, userName) {
  const appName = "MERN Auth Application";

  return `
  <!DOCTYPE html>
  <html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Email Verification</title>
  </head>

  <body style="
    margin: 0;
    padding: 0;
    background-color: #f1f5f9;
    font-family: Arial, Helvetica, sans-serif;
  ">

    <table width="100%" cellpadding="0" cellspacing="0"
      style="background-color: #f1f5f9; padding: 40px 15px;">

      <tr>
        <td align="center">

          <table width="100%" cellpadding="0" cellspacing="0"
            style="
              max-width: 560px;
              background-color: #ffffff;
              border-radius: 14px;
              overflow: hidden;
              border: 1px solid #e2e8f0;
            ">

            <!-- Header -->
            <tr>
              <td style="
                background-color: #111827;
                padding: 30px 35px;
                text-align: center;
              ">

                <h1 style="
                  margin: 0;
                  color: #ffffff;
                  font-size: 23px;
                  font-weight: 700;
                  letter-spacing: 0.5px;
                ">
                  ${appName}
                </h1>

                <p style="
                  margin: 10px 0 0;
                  color: #cbd5e1;
                  font-size: 13px;
                ">
                  Secure account verification
                </p>

              </td>
            </tr>

            <!-- Main Content -->
            <tr>
              <td style="padding: 40px 35px 25px;">

                <p style="
                  margin: 0 0 12px;
                  color: #64748b;
                  font-size: 13px;
                  font-weight: 600;
                  text-transform: uppercase;
                  letter-spacing: 1.5px;
                ">
                  Email Verification
                </p>

                <h2 style="
                  margin: 0 0 16px;
                  color: #0f172a;
                  font-size: 26px;
                  line-height: 1.4;
                  font-weight: 700;
                ">
                  Hello ${userName},
                </h2>

                <p style="
                  margin: 0;
                  color: #475569;
                  font-size: 15px;
                  line-height: 1.8;
                ">
                  Thank you for joining us! We are excited to have you
                  on board. To complete your registration and verify
                  your email address, please use the verification code below.
                </p>

                <!-- OTP Section -->
                <table width="100%" cellpadding="0" cellspacing="0"
                  style="
                    margin: 30px 0;
                    background-color: #f8fafc;
                    border: 1px solid #e2e8f0;
                    border-radius: 12px;
                  ">

                  <tr>
                    <td align="center" style="padding: 28px 15px;">

                      <p style="
                        margin: 0 0 15px;
                        color: #64748b;
                        font-size: 12px;
                        font-weight: 700;
                        letter-spacing: 2px;
                      ">
                        YOUR VERIFICATION CODE
                      </p>

                      <h1 style="
                        margin: 0;
                        color: #4f46e5;
                        font-size: 36px;
                        font-weight: 700;
                        letter-spacing: 9px;
                      ">
                        ${verificationCode}
                      </h1>

                      <p style="
                        margin: 15px 0 0;
                        color: #94a3b8;
                        font-size: 12px;
                      ">
                        Enter this code on the verification page.
                      </p>

                    </td>
                  </tr>
                </table>

                <!-- Expiry -->
                <p style="
                  margin: 0;
                  color: #64748b;
                  font-size: 14px;
                  line-height: 1.7;
                  text-align: center;
                ">
                  This verification code is valid for
                  <strong style="color: #dc2626;">5 minutes.</strong>
                </p>

                <!-- Security Notice -->
                <table width="100%" cellpadding="0" cellspacing="0"
                  style="
                    margin-top: 30px;
                    background-color: #fffbeb;
                    border-left: 4px solid #f59e0b;
                    border-radius: 6px;
                  ">

                  <tr>
                    <td style="padding: 16px 18px;">

                      <p style="
                        margin: 0 0 6px;
                        color: #92400e;
                        font-size: 13px;
                        font-weight: 700;
                      ">
                        Security Reminder
                      </p>

                      <p style="
                        margin: 0;
                        color: #92400e;
                        font-size: 12px;
                        line-height: 1.7;
                      ">
                        Never share this verification code with anyone.
                        Our team will never ask you to disclose your OTP.
                      </p>

                    </td>
                  </tr>
                </table>

                <p style="
                  margin: 30px 0 0;
                  color: #64748b;
                  font-size: 13px;
                  line-height: 1.7;
                ">
                  If you did not create an account, you can safely
                  ignore this email. No further action is required.
                </p>

              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td align="center" style="
                padding: 25px 20px;
                background-color: #f8fafc;
                border-top: 1px solid #e2e8f0;
              ">

                <p style="
                  margin: 0;
                  color: #334155;
                  font-size: 13px;
                  font-weight: 700;
                ">
                  ${appName}
                </p>

                <p style="
                  margin: 9px 0 0;
                  color: #94a3b8;
                  font-size: 11px;
                  line-height: 1.6;
                ">
                  © ${new Date().getFullYear()} ${appName}. All rights reserved.
                </p>

                <p style="
                  margin: 5px 0 0;
                  color: #94a3b8;
                  font-size: 11px;
                ">
                  This is an automated message. Please do not reply.
                </p>

              </td>
            </tr>

          </table>

          <p style="
            margin: 20px 0 0;
            color: #94a3b8;
            font-size: 11px;
            text-align: center;
          ">
            Thank you for choosing ${appName}.
          </p>

        </td>
      </tr>

    </table>

  </body>
  </html>
  `;
}

export const verifyOTP = catchAsyncError(async (req, res, next) => {
  const { email, phone, Otp } = req.body;

  const validatePhoneNumber = (phone) => {
    const phoneRegex = /^\+923[0-9]{9}$/;
    return phoneRegex.test(phone);
  };

  if (!validatePhoneNumber(phone)) {
    throw new ErrorHandler("Invalid Phone Number", 400);
  }

  try {
    const userAllEntries = await userModle
      .find({
        $or: [
          { email, accountVerified: false },
          { phone, accountVerified: false },
        ],
      })
      .sort({ createdAt: -1 });

    if (!userAllEntries) {
      return next(new ErrorHandler("User not found", 400));
    }

    let user;

    if (userAllEntries.length > 1) {
      user = userAllEntries[0];

      await userModle.DeleteMany({
        _id: { $ne: user._id },
        $or: [
          { email, accountVerified: false },
          { phone, accountVerified: false },
        ],
      });
    } else {
      user = userAllEntries[0];
    }

    if (user.verificationCode != Number(Otp)) {
      return next(new ErrorHandler("Invalid OTP", 400));
    }

    const currentTime = Date.now();
    const verificationCodeExpire = new Date(
      user.verificationCodeExpire,
    ).getTime();

    if (currentTime > verificationCodeExpire) {
      return next(new ErrorHandler("OTP Expired."), 400);
    }

    user.accountVerified = true;
    user.verificationCode = null;
    user.verificationCodeExpire = null;

    await user.save({ validateModifiedOnly: true });
    sendToken(user, 200, "Account Verified", res);
  } catch (error) {
    return next(new ErrorHandler("Internal Server Error", 500));
  }
});

export const login = catchAsyncError(async (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return next(new ErrorHandler("Email and Password are required.", 400));
  }

  const user = await userModle
    .findOne({
      email,
      accountVerified: true,
    })
    .select("+password");

  if (!user) {
    return next(new ErrorHandler("User not found.", 400));
  }

  const isPasswordMatched = user.comparePassword(password);

  if (!isPasswordMatched) {
    return next(new ErrorHandler("Password Incorrect.", 400));
  }
  sendToken(user, 200, "User logged In Successfully", res);
});

export const logOut = catchAsyncError(async (req, res, next) => {
  res
    .status(200)
    .cookie("token", "", {
      expires: new Date(Date.now()),
      httpOnly: true,
    })
    .json({
      success: true,
      message: "User logeed out succesfully!",
    });
});

export const getUser = catchAsyncError(async (req, res, next) => {
  const user = req.user;
  res.status(200).json({
    success: true,
    message: "User fetched successfully",
    user,
  });
});

export const forgetPassword = catchAsyncError(async (req, res, next) => {
  const { email } = req.body;
  const user = await userModle.findOne({
    email,
    accountVerified: true,
  });
  if (!user) {
    return next(new ErrorHandler("User not found.", 404));
  }
  const resetToken = user.generateResetToken();
  await user.save({ validateBeforeSave: false });
  const resetpasswordUrl = `${process.env.FRONTEND_URL}/password/reset/${resetToken}`;
  const message = `Your reset password token is \n\n ${resetpasswordUrl}. if you don't requested for this email ignore it.`;

  try {
    sendEmail({
      email,
      subject: "MERN Authentication App Reset Password",
      message,
    });
    res.status(200).json({
      success: true,
      message: `Email for reset password sent to ${user.email} successfully`,
    });
  } catch (error) {
    user.resetpasswordToken = undefined;
    user.resetpasswordExpire = undefined;
    await user.save({ validateBeforeSave: false });
    return next(
      new ErrorHandler(error.message || "Cannot Reset password Token."),
      400,
    );
  }
});

export const resetPassword = catchAsyncError(async (req, res, next) => {
  const { token } = req.params;
  const resetpasswordToken = crypto
    .createHash("sha256")
    .update(token)
    .digest("hex");

  const user = await userModle.findOne({
    resetpasswordToken,
    resetpasswordExpire: { $gt: Date.now() },
  });
  if (!user) {
    return next(
      new ErrorHandler(
        "Invalid reset paswword token or has been expired.",
        400,
      ),
    );
  }

  if (req.body.password !== req.body.confirmPassword) {
    return next(
      new ErrorHandler("Password & Confirm pssword do not match.", 400),
    );
  }

  user.password = req.body.password;
  user.resetpasswordToken = undefined;
  user.resetpasswordExpire = undefined;
  await user.save();

  sendToken(user, 200, "Reset password Successfully", res);
});

export default registerUser;
