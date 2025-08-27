import { type NextRequest, NextResponse } from "next/server"
import { SendMailClient } from "zeptomail";

export async function POST(request: NextRequest) {
  try {
    const { email, name, recommendation, resultId } = await request.json()

    // Validate input data
    if (!email || !name || !recommendation || !resultId) {
      console.error("Missing required email data:", { email: !!email, name: !!name, recommendation: !!recommendation, resultId: !!resultId })
      return NextResponse.json({ error: "Missing required email data" }, { status: 400 })
    }

    if (!process.env.ZEPTOMAIL_API_KEY || !process.env.ZEPTOMAIL_FROM_EMAIL) {
      console.error("Missing ZeptoMail configuration")
      throw new Error("Missing ZeptoMail configuration")
    }

    console.log("Attempting to send email to:", email)

    const url = "https://api.zeptomail.in/"
    const token = process.env.ZEPTOMAIL_API_KEY

    const client = new SendMailClient({ url, token })

    const emailData = {
      from: {
        address: process.env.ZEPTOMAIL_FROM_EMAIL,
        name: "Quiz App",
      },
      to: [
        {
          email_address: {
            address: email,
            name: name,
          },
        },
      ],
      subject: `Your Personalized Fitness Recommendation - ${recommendation.title}`,
      htmlbody: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #ffffff;">
          <div style="text-align: center; margin-bottom: 30px;">
            <h1 style="color: #1f2937; margin: 0; font-size: 28px;">Your Fitness Journey Starts Here!</h1>
            <p style="color: #6b7280; margin: 10px 0 0 0; font-size: 16px;">Hi ${name}, thank you for completing our fitness quiz!</p>
          </div>
          
          <div style="background: linear-gradient(135deg, #14b8a6 0%, #10b981 100%); color: white; padding: 25px; border-radius: 12px; margin: 25px 0; text-align: center;">
            <h2 style="margin: 0 0 10px 0; font-size: 24px;">${recommendation.title}</h2>
            <p style="margin: 0; font-size: 18px; opacity: 0.9;">
              ${recommendation.description}
            </p>
          </div>

          <div style="background-color: #f8fafc; padding: 25px; border-radius: 12px; margin: 25px 0; border-left: 4px solid #14b8a6;">
            <h3 style="color: #1f2937; margin: 0 0 20px 0; font-size: 20px;">Your Personalized Action Plan:</h3>
            <div style="color: #4b5563; line-height: 1.8;">
              ${recommendation.tips.map((tip, index) => `
                <div style="margin-bottom: 15px; padding: 12px; background: white; border-radius: 8px; border-left: 3px solid #14b8a6;">
                  <strong style="color: #14b8a6;">Step ${index + 1}:</strong> ${tip}
                </div>
              `).join("")}
            </div>
          </div>

          <div style="background-color: #1f2937; color: white; padding: 20px; border-radius: 12px; text-align: center; margin: 30px 0;">
            <h3 style="margin: 0 0 10px 0; color: #14b8a6;">Ready to Get Started?</h3>
            <p style="margin: 0; font-size: 16px; line-height: 1.6;">
              Save this email as your personal fitness roadmap!<br>
              <span style="font-size: 14px; opacity: 0.8;">Track your progress and refer back to these tips whenever you need motivation.</span>
            </p>
          </div>

          <div style="border-top: 1px solid #e5e7eb; padding-top: 20px; margin-top: 30px; text-align: center;">
            <p style="color: #9ca3af; font-size: 14px; margin: 0;">
              <strong>Quiz completed on:</strong> ${new Date().toLocaleDateString()}<br>
              <strong>Result ID:</strong> ${resultId}<br>
              <span style="font-size: 12px;">Keep this ID for your records</span>
            </p>
          </div>
        </div>
      `,
      textbody: `
YOUR FITNESS JOURNEY STARTS HERE!

Hi ${name},

Thank you for completing our fitness quiz! Here's your personalized recommendation:

${recommendation.title.toUpperCase()}
${recommendation.description}

YOUR PERSONALIZED ACTION PLAN:
${recommendation.tips.map((tip, index) => `${index + 1}. ${tip}`).join("\n")}

READY TO GET STARTED?
Save this email as your personal fitness roadmap! Track your progress and refer back to these tips whenever you need motivation.

Quiz completed on: ${new Date().toLocaleDateString()}
Result ID: ${resultId}

Keep this ID for your records.
      `,
    }

    const result = await client.sendMail(emailData)
    
    console.log("Email sent successfully:", result)

    return NextResponse.json({
      success: true,
      result: result,
    })
  } catch (error) {
    console.error("Email sending error:", error)
    console.error("Error details:", error?.message || error)
    return NextResponse.json({ 
      error: "Failed to send email", 
      details: error?.message || "Unknown error"
    }, { status: 500 })
  }
}
