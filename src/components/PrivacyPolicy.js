import React from 'react';
import './PrivacyPolicy.css';

const PrivacyPolicy = ({ onBackClick }) => {
  return (
    <div className="legal-page">
      <div className="legal-container">
        <div className="legal-header">
          <h1>Privacy Policy</h1>
          <p className="last-updated">Last updated: {new Date().toLocaleDateString()}</p>
        </div>

        <div className="legal-content">
          <section>
            <h2>1. Introduction</h2>
            <p>
              Welcome to Bharat Pulse ("we," "our," or "us"). We are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
            </p>
            <p>
              Bharat Pulse is India's premier diplomatic intelligence platform, providing comprehensive insights into India's diplomatic landscape and global engagement. By using our services, you agree to the collection and use of information in accordance with this policy.
            </p>
          </section>

                     <section>
             <h2>2. Information We Collect</h2>
             
             <h3>2.1 Automatically Collected Information</h3>
             <p>When you visit our website, we automatically collect:</p>
             <ul>
               <li>IP address and device information</li>
               <li>Browser type and version</li>
               <li>Operating system</li>
               <li>Pages visited and time spent</li>
               <li>Referring website</li>
             </ul>

             <h3>2.2 Cookies and Tracking Technologies</h3>
             <p>
               We use cookies and similar tracking technologies to enhance your experience and analyze website traffic. You can control cookie settings through your browser preferences.
             </p>
           </section>

                     <section>
             <h2>3. How We Use Your Information</h2>
             <p>We use the collected information for the following purposes:</p>
             <ul>
               <li>Provide and maintain our diplomatic intelligence services</li>
               <li>Analyze usage patterns and improve our platform</li>
               <li>Ensure platform security</li>
               <li>Comply with legal obligations</li>
             </ul>
           </section>

          <section>
            <h2>4. Information Sharing and Disclosure</h2>
            <p>We do not sell, trade, or rent your personal information to third parties. We may share your information in the following circumstances:</p>
            <ul>
              <li><strong>Service Providers:</strong> With trusted third-party service providers who assist in operating our website and services</li>
              <li><strong>Legal Requirements:</strong> When required by law or to protect our rights and safety</li>
              <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets</li>
              <li><strong>Consent:</strong> With your explicit consent for specific purposes</li>
            </ul>
          </section>

          <section>
            <h2>5. Data Security</h2>
            <p>
              We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet is 100% secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2>6. Data Retention</h2>
            <p>
              We retain your personal information only for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law.
            </p>
          </section>

                     <section>
             <h2>7. Your Rights and Choices</h2>
             <p>You have the following rights regarding your information:</p>
             <ul>
               <li><strong>Access:</strong> Request access to your information</li>
               <li><strong>Deletion:</strong> Request deletion of your information</li>
               <li><strong>Opt-out:</strong> Control cookie settings through your browser</li>
             </ul>
           </section>

          <section>
            <h2>8. International Data Transfers</h2>
            <p>
              Your information may be transferred to and processed in countries other than your own. We ensure that such transfers comply with applicable data protection laws and implement appropriate safeguards.
            </p>
          </section>

          <section>
            <h2>9. Children's Privacy</h2>
            <p>
              Our services are not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If you are a parent or guardian and believe your child has provided us with personal information, please contact us.
            </p>
          </section>

          <section>
            <h2>10. Third-Party Links</h2>
            <p>
              Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of these external sites. We encourage you to review their privacy policies.
            </p>
          </section>

          <section>
            <h2>11. Changes to This Privacy Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date. Your continued use of our services after such changes constitutes acceptance of the updated policy.
            </p>
          </section>

          <section>
            <h2>12. Contact Information</h2>
            <p>
              If you have any questions about this Privacy Policy or our privacy practices, please contact us:
            </p>
            <div className="contact-info">
              <p><strong>Email:</strong> priyanshinegi001@gmail.com</p>
              <p><strong>Founder:</strong> Priyanshi Negi</p>
              <p><strong>Platform:</strong> Bharat Pulse</p>
            </div>
          </section>
        </div>

        <div className="legal-footer">
          <button className="back-button" onClick={onBackClick}>
            ← Back to Main
          </button>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy; 