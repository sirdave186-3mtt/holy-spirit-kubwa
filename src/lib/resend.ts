import { Resend } from "resend";

export async function sendMassIntentionEmail(payload: {
    intentionType: string;
    intentionDetails: string;
    preferredDate: string;
    preferredMassTime: string;
    requesterName: string;
    requesterPhone: string;
    requesterEmail?: string;
    stipendReference?: string;
}) {
    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.PARISH_OFFICE_EMAIL || "parishoffice@holyspiritkubwa.org";

    if (!apiKey || apiKey.includes("your_resend")) {
        console.log("[Resend Mock] Mass Intention Email Payload:", payload);
        return { sent: false, mock: true };
    }

    const resend = new Resend(apiKey);

    await resend.emails.send({
        from: "Holy Spirit Parish Portal <onboarding@resend.dev>",
        to: [toEmail],
        subject: `New Mass Intention: ${payload.preferredDate} (${payload.preferredMassTime})`,
        html: `
      <div style="font-family: sans-serif; max-width: 600px; color: #0F2342;">
        <h2 style="border-bottom: 2px solid #8B1E1E; padding-bottom: 8px;">
          New Mass Intention Request — Holy Spirit Catholic Church, Kubwa
        </h2>
        <p><strong>Category:</strong> ${payload.intentionType}</p>
        <p><strong>Preferred Date & Mass:</strong> ${payload.preferredDate} — ${payload.preferredMassTime}</p>
        <p><strong>Intention Details:</strong><br/>${payload.intentionDetails}</p>
        <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
        <p><strong>Requested By:</strong> ${payload.requesterName}</p>
        <p><strong>Phone / WhatsApp:</strong> ${payload.requesterPhone}</p>
        <p><strong>Email:</strong> ${payload.requesterEmail || "Not provided"}</p>
        <p><strong>Bank Transfer Ref:</strong> ${payload.stipendReference || "Not provided"}</p>
      </div>
    `,
    });

    return { sent: true };
}