# EmailJS Setup Instructions

Follow these steps to set up email notifications for your contact form:

## Step 1: Create EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Sign up for a free account (allows 200 emails/month)

## Step 2: Add Email Service

1. After logging in, go to **Email Services**
2. Click **Add New Service**
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the instructions to connect your email: `kishorupadhyaya222@gmail.com`
5. Note down your **Service ID**

## Step 3: Create Email Template

1. Go to **Email Templates**
2. Click **Create New Template**
3. Set up your template with these variables:

**Template Content:**
```
Subject: New Contact Form Submission from {{from_name}}

You have received a new contact form submission:

Name: {{from_name}}
Email: {{from_email}}
Platform: {{platform}}

Message:
{{message}}

---
This message was sent from your portfolio contact form.
```

4. Note down your **Template ID**

## Step 4: Get Your Public Key

1. Go to **Account** → **General**
2. Find your **Public Key** (also called API Key)
3. Copy this key

## Step 5: Update Your Code

Open `src/components/Contact.tsx` and replace these values (around line 48-50):

```typescript
const serviceId = 'YOUR_SERVICE_ID'; // Replace with your Service ID from step 2
const templateId = 'YOUR_TEMPLATE_ID'; // Replace with your Template ID from step 3
const publicKey = 'YOUR_PUBLIC_KEY'; // Replace with your Public Key from step 4
```

## Step 6: Test

1. Save the file
2. Fill out your contact form
3. Check your email: `kishorupadhyaya222@gmail.com`

## Example Configuration

Your final code should look like:
```typescript
const serviceId = 'service_abc123'; 
const templateId = 'template_xyz789';
const publicKey = 'your_public_key_here';
```

## Troubleshooting

- **Emails not arriving?** Check your EmailJS dashboard for errors
- **Template variables not showing?** Make sure variable names match exactly
- **Rate limit exceeded?** Free plan allows 200 emails/month
- **Need help?** Contact EmailJS support at support@emailjs.com

## Alternative: Use FormSubmit (Simpler Option)

If you want an even simpler solution without EmailJS setup:

1. Replace the form action with FormSubmit:
   ```html
   <form action="https://formsubmit.co/kishorupadhyaya222@gmail.com" method="POST">
   ```

2. This will send form submissions directly to your email without any configuration!
