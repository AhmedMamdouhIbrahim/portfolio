import { Injectable } from '@angular/core';
import emailjs from '@emailjs/browser';

@Injectable({ providedIn: 'root' })
export class EmailService {
  // ضع هنا بياناتك من emailjs.com
  private SERVICE_ID  = 'YOUR_SERVICE_ID';
  private TEMPLATE_ID = 'YOUR_TEMPLATE_ID';
  private PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';

  async send(name: string, email: string, subject: string, message: string): Promise<void> {
    await emailjs.send(
      this.SERVICE_ID,
      this.TEMPLATE_ID,
      {
        from_name:    name,
        from_email:   email,
        subject:      subject,
        message:      message,
        to_email:     'hamadadoha2006@gmail.com',
      },
      this.PUBLIC_KEY
    );
  }
}
