import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "https://esm.sh/resend@4.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  phone?: string;
  message: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const formData: ContactFormData = await req.json();
    console.log("Received contact form submission:", { name: formData.name, email: formData.email });

    // Send email to company
    const companyEmailResponse = await resend.emails.send({
      from: "Microbial Innovations <info@microbialinnovations.com>",
      to: ["bruce@microbialinnovations.com"],
      subject: `New Contact Form Submission from ${formData.name}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${formData.name}</p>
        <p><strong>Email:</strong> ${formData.email}</p>
        ${formData.company ? `<p><strong>Company:</strong> ${formData.company}</p>` : ''}
        ${formData.phone ? `<p><strong>Phone:</strong> ${formData.phone}</p>` : ''}
        <p><strong>Message:</strong></p>
        <p>${formData.message.replace(/\n/g, '<br>')}</p>
      `,
    });

    console.log("Company email sent successfully:", companyEmailResponse);

    // Send confirmation email to customer (and copy Bruce)
    const confirmationEmailResponse = await resend.emails.send({
      from: "Microbial Innovations <info@microbialinnovations.com>",
      to: [formData.email, "bruce@microbialinnovations.com"],
      subject: "Thank You for Contacting Microbial Innovations",
      html: `
        <h1>Thank you for contacting us, ${formData.name}!</h1>
        <p>We have received your message and will get back to you within 24-48 business hours.</p>
        <p><strong>Your message:</strong></p>
        <p style="background-color: #f5f5f5; padding: 15px; border-radius: 5px;">${formData.message.replace(/\n/g, '<br>')}</p>
        <p>Best regards,<br>The Microbial Innovations Team</p>
        <hr>
        <p style="font-size: 12px; color: #666;">
          Microbial Innovations - Revolutionizing Oil Recovery with Microbial Technology
        </p>
      `,
    });

    console.log("Confirmation email sent successfully:", confirmationEmailResponse);

    return new Response(
      JSON.stringify({ 
        success: true, 
        companyEmail: companyEmailResponse,
        confirmationEmail: confirmationEmailResponse 
      }), 
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          ...corsHeaders,
        },
      }
    );
  } catch (error: any) {
    console.error("Error in send-contact-email function:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
