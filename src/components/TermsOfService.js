import React from 'react';
import './TermsOfService.css';

const TermsOfService = ({ onBackClick }) => {
  return (
    <div className="legal-page">
      <div className="legal-container">
        <div className="legal-header">
          <h1>Terms of Service</h1>
          <p className="last-updated">Last updated: {new Date().toLocaleDateString()}</p>
        </div>

        <div className="legal-content">
          <section>
            <h2>1. Acceptance of Terms</h2>
            <p>
              By accessing and using Bharat Pulse ("the Platform"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
            <p>
              Bharat Pulse is India's premier diplomatic intelligence platform, providing comprehensive insights into India's diplomatic landscape and global engagement. These Terms of Service govern your use of our website and services.
            </p>
          </section>

          <section>
            <h2>2. Description of Service</h2>
            <p>
              Bharat Pulse provides diplomatic intelligence, analysis, and insights through various services including:
            </p>
            <ul>
              <li>Latest diplomatic news and updates</li>
              <li>Analytics and engagement dashboards</li>
              <li>Bharat diplomatic highlights</li>
              <li>Policy analysis and doctrines</li>
              <li>EAM speeches and official statements</li>
              <li>Search and filtering capabilities</li>
            </ul>
          </section>

                     <section>
             <h2>3. Platform Usage</h2>
             <p>
               Bharat Pulse is a free-to-use platform that provides diplomatic intelligence and analysis. You are responsible for:
             </p>
             <ul>
               <li>Using the platform in accordance with these terms</li>
               <li>Respecting the intellectual property of content providers</li>
               <li>Not interfering with the platform's functionality</li>
             </ul>
           </section>

          <section>
            <h2>4. Acceptable Use Policy</h2>
            <p>You agree not to use the Platform to:</p>
            <ul>
              <li>Violate any applicable laws or regulations</li>
              <li>Infringe upon the rights of others</li>
              <li>Transmit harmful, offensive, or inappropriate content</li>
              <li>Attempt to gain unauthorized access to our systems</li>
              <li>Interfere with the proper functioning of the Platform</li>
              <li>Use automated systems to access the Platform without permission</li>
              <li>Distribute malware or engage in phishing activities</li>
            </ul>
          </section>

          <section>
            <h2>5. Intellectual Property Rights</h2>
            <p>
              The Platform and its original content, features, and functionality are owned by Bharat Pulse and are protected by international copyright, trademark, patent, trade secret, and other intellectual property laws.
            </p>
            <p>
              You may not reproduce, distribute, modify, create derivative works of, publicly display, publicly perform, republish, download, store, or transmit any of the material on our Platform without our prior written consent.
            </p>
          </section>

                     <section>
             <h2>6. Content Sources</h2>
             <p>
               Bharat Pulse aggregates content from various news sources and official government channels. We do not claim ownership of this content and provide proper attribution to original sources.
             </p>
             <p>
               All content is used for informational and educational purposes in accordance with fair use principles.
             </p>
           </section>

          <section>
            <h2>7. Privacy and Data Protection</h2>
            <p>
              Your privacy is important to us. Our collection and use of personal information is governed by our Privacy Policy, which is incorporated into these Terms of Service by reference.
            </p>
          </section>

          <section>
            <h2>8. Disclaimers and Limitations</h2>
            <h3>8.1 Service Availability</h3>
            <p>
              We strive to maintain the Platform's availability but do not guarantee uninterrupted access. The Platform may be temporarily unavailable due to maintenance, updates, or technical issues.
            </p>
            
            <h3>8.2 Content Accuracy</h3>
            <p>
              While we endeavor to provide accurate and up-to-date information, we do not warrant the accuracy, completeness, or reliability of any content on the Platform. Information is provided "as is" for informational purposes only.
            </p>
            
            <h3>8.3 Limitation of Liability</h3>
            <p>
              To the maximum extent permitted by law, Bharat Pulse shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of the Platform.
            </p>
          </section>

          <section>
            <h2>9. Third-Party Links and Services</h2>
            <p>
              The Platform may contain links to third-party websites or services. We are not responsible for the content, privacy policies, or practices of any third-party sites. Your use of third-party services is at your own risk.
            </p>
          </section>

                     <section>
             <h2>10. Platform Access</h2>
             <p>
               Bharat Pulse reserves the right to modify, suspend, or discontinue the platform at any time without prior notice.
             </p>
             <p>
               We may also restrict access to the platform if we detect misuse or violation of these terms.
             </p>
           </section>

          <section>
            <h2>11. Governing Law and Jurisdiction</h2>
            <p>
              These Terms of Service shall be governed by and construed in accordance with the laws of India. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts in India.
            </p>
          </section>

          <section>
            <h2>12. Changes to Terms</h2>
            <p>
              We reserve the right to modify these Terms of Service at any time. We will notify users of any material changes by posting the new Terms of Service on this page and updating the "Last updated" date.
            </p>
            <p>
              Your continued use of the Platform after such changes constitutes acceptance of the updated terms.
            </p>
          </section>

          <section>
            <h2>13. Severability</h2>
            <p>
              If any provision of these Terms of Service is held to be invalid or unenforceable, the remaining provisions will continue to be valid and enforceable to the fullest extent permitted by law.
            </p>
          </section>

          <section>
            <h2>14. Contact Information</h2>
            <p>
              If you have any questions about these Terms of Service, please contact us:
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

export default TermsOfService; 