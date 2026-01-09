import JoinUs from "../models/JoinUsModel.js";
import {
  SendThankYouEmail,
  SendAdminNotification,
} from "../services/EmailService.js";

export const SubmitJoinUs = async (req, res) => {
  // try {
  //   const joinUs = new JoinUs(req.body);
  //   await joinUs.save();

  //   // Send emails in parallel
  //   try {
  //     await Promise.all([
  //       SendThankYouEmail({
  //         name: joinUs.name,
  //         email: joinUs.email,
  //         joinAs: joinUs.joinAs,
  //       }),
  //       SendAdminNotification(joinUs.toObject()),
  //     ]);
  //   } catch (emailError) {
  //     console.error("Email sending error:", emailError);
  //   }

  try {
    console.log("📝 Creating new JoinUs entry...");
    const joinUs = new JoinUs(req.body);
    await joinUs.save();
    console.log("✅ JoinUs entry saved:", joinUs._id);

    // Send emails in parallel with individual error handling
    const emailResults = await Promise.allSettled([
      SendThankYouEmail({
        name: joinUs.name,
        email: joinUs.email,
        joinAs: joinUs.joinAs,
      }),
      SendAdminNotification(joinUs.toObject()),
    ]);

    // Check email results
    const [thankYouResult, adminResult] = emailResults;

    if (thankYouResult.status === "rejected") {
      console.error("❌ Thank you email failed:", thankYouResult.reason);
    } else {
      console.log("✅ Thank you email sent successfully");
    }

    if (adminResult.status === "rejected") {
      console.error("❌ Admin notification failed:", adminResult.reason);
    } else {
      console.log("✅ Admin notification sent successfully");
    }

    res.status(201).json({
      message: "Join Us form submitted successfully",
      data: joinUs,
    });
  } catch (error) {
    // Duplicate email error
    if (error.code === 11000) {
      return res.status(409).json({
        message: "This email has already been used",
      });
    }

    console.error("JoinUs Error:", error);
    res.status(500).json({
      message: "Something went wrong",
    });
  }
};
