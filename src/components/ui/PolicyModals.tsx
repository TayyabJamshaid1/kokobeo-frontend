import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "./Button";

/**
 * PolicyModals Component
 * Displays privacy policy and terms of service modals
 */
const PolicyModals = ({ 
  showPrivacyModal, 
  showTermsModal, 
  onClosePrivacy, 
  onCloseTerms 
}) => {
  return (
    <>
      {/* Privacy Policy Modal */}
      <AnimatePresence>
        {showPrivacyModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-white rounded-xl max-w-3xl w-full p-6 relative max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={onClosePrivacy}
                className="absolute right-4 top-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
              
              <h2 className="text-2xl font-bold mb-6 pr-10">Privacy Policy</h2>
              
              <div className="prose prose-sm max-w-none">
                <h3>1. Introduction</h3>
                <p>
                  Welcome to Kokobeo. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our platform. Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the platform.
                </p>
                
                <h3>2. Information We Collect</h3>
                <p>
                  We collect information that you provide directly to us when you register for an account, create or modify your profile, set preferences, sign-up for or make purchases through the platform.
                </p>
                <p>This information may include:</p>
                <ul>
                  <li>Your name, email address, phone number, and password</li>
                  <li>Profile information such as your photo, profession, and skills</li>
                  <li>Payment and banking information</li>
                  <li>Verification documents such as identification cards or certificates</li>
                  <li>Communications between you and other users or our support team</li>
                </ul>
                
                <h3>3. How We Use Your Information</h3>
                <p>We may use the information we collect about you to:</p>
                <ul>
                  <li>Provide, maintain, and improve our platform</li>
                  <li>Connect clients with professionals</li>
                  <li>Process transactions and send related information</li>
                  <li>Send administrative messages, updates, and security alerts</li>
                  <li>Respond to your comments, questions, and requests</li>
                  <li>Provide customer service and technical support</li>
                  <li>Monitor and analyze trends, usage, and activities</li>
                  <li>Personalize and improve the platform</li>
                  <li>Detect, investigate, and prevent fraudulent transactions and other illegal activities</li>
                </ul>
                
                <h3>4. Sharing of Information</h3>
                <p>
                  We may share the personal information we collect with third parties as follows:
                </p>
                <ul>
                  <li>With other users as needed to facilitate connections between clients and professionals</li>
                  <li>With service providers who perform services on our behalf</li>
                  <li>In response to legal process or when we believe in good faith that disclosure is necessary</li>
                  <li>In connection with a change in ownership or corporate reorganization</li>
                </ul>
                
                <h3>5. Security</h3>
                <p>
                  We implement appropriate technical and organizational measures to protect your personal information against unauthorized or unlawful processing, accidental loss, destruction, or damage.
                </p>
                
                <h3>6. Your Rights</h3>
                <p>
                  Depending on your location, you may have certain rights regarding your personal information, such as the right to access, correct, or delete your data.
                </p>
                
                <h3>7. Changes to This Privacy Policy</h3>
                <p>
                  We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the effective date.
                </p>
                
                <h3>8. Contact Us</h3>
                <p>
                  If you have any questions about this Privacy Policy, please contact us at privacy@kokobeo.com.
                </p>
                
                <p className="text-sm text-gray-600 mt-6">Last updated: February 15, 2025</p>
              </div>
              
              <div className="mt-6 flex justify-end">
                <Button onClick={onClosePrivacy}>
                  I Understand
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Terms of Service Modal */}
      <AnimatePresence>
        {showTermsModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-white rounded-xl max-w-3xl w-full p-6 relative max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={onCloseTerms}
                className="absolute right-4 top-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
              
              <h2 className="text-2xl font-bold mb-6 pr-10">Terms of Service</h2>
              
              <div className="prose prose-sm max-w-none">
                <h3>1. Acceptance of Terms</h3>
                <p>
                  By accessing or using the Kokobeo platform, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using or accessing this platform.
                </p>
                
                <h3>2. User Accounts</h3>
                <p>
                  When you create an account with us, you must provide accurate, complete, and current information. You are responsible for safeguarding the password and for all activities that occur under your account.
                </p>
                
                <h3>3. Platform Usage</h3>
                <h4>For Clients:</h4>
                <ul>
                  <li>You may post job opportunities and hire professionals through our platform</li>
                  <li>You agree to pay for services promptly as outlined in your agreements</li>
                  <li>You will provide clear project requirements and communicate professionally</li>
                </ul>
                
                <h4>For Professionals:</h4>
                <ul>
                  <li>You may offer your professional services through our platform</li>
                  <li>You must accurately represent your skills, experience, and qualifications</li>
                  <li>You agree to deliver services as outlined in your agreements with clients</li>
                </ul>
                
                <h3>4. Payments and Fees</h3>
                <p>
                  Kokobeo charges service fees for facilitating connections between clients and professionals. These fees will be clearly disclosed in our Fee Schedule, which may be updated from time to time. All payments must be processed through our platform.
                </p>
                
                <h3>5. Prohibited Activities</h3>
                <p>You agree not to:</p>
                <ul>
                  <li>Circumvent our platform to avoid service fees</li>
                  <li>Post false, misleading, or fraudulent content</li>
                  <li>Harass, abuse, or harm other users</li>
                  <li>Use the platform for any illegal purpose</li>
                  <li>Infringe on the intellectual property rights of others</li>
                  <li>Attempt to gain unauthorized access to any part of the platform</li>
                </ul>
                
                <h3>6. Content Ownership</h3>
                <p>
                  Users retain ownership of the content they create and share on the platform. By posting content, you grant Kokobeo a non-exclusive, worldwide, royalty-free license to use, display, and distribute your content in connection with providing our services.
                </p>
                
                <h3>7. Dispute Resolution</h3>
                <p>
                  In the event of a dispute between users, we encourage direct communication first. If that fails, Kokobeo provides a dispute resolution process that both parties agree to use before pursuing other remedies.
                </p>
                
                <h3>8. Termination</h3>
                <p>
                  We may terminate or suspend your account and access to our platform immediately, without prior notice, for conduct that we believe violates these Terms of Service or is harmful to other users, us, or third parties.
                </p>
                
                <h3>9. Limitation of Liability</h3>
                <p>
                  To the maximum extent permitted by law, Kokobeo shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the platform.
                </p>
                
                <h3>10. Changes to Terms</h3>
                <p>
                  We reserve the right to modify these terms at any time. We will provide notice of significant changes by posting an update on our website or by other reasonable means.
                </p>
                
                <h3>11. Governing Law</h3>
                <p>
                  These Terms shall be governed by and construed in accordance with the laws of [Jurisdiction], without regard to its conflict of law principles.
                </p>
                
                <p className="text-sm text-gray-600 mt-6">Last updated: February 15, 2025</p>
              </div>
              
              <div className="mt-6 flex justify-end">
                <Button onClick={onCloseTerms}>
                  I Accept
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default PolicyModals;