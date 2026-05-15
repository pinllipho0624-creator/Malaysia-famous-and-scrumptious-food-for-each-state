import { motion } from 'framer-motion';

interface Props {
  onBack: () => void;
}

const sections = [
  {
    title: 'Information We Collect',
    content: `This website is an informational and cultural exploration platform. We do not require user registration or account creation. When you visit this site, standard web server logs may record your IP address, browser type, referring pages, and pages visited. This information is used solely to maintain site performance and security.`,
  },
  {
    title: 'Cookies',
    content: `We may use essential cookies to remember your language preference during a session (e.g., English, Bahasa Melayu, or Chinese). These session cookies expire when you close your browser. We do not use third-party advertising cookies or tracking pixels.`,
  },
  {
    title: 'How We Use Information',
    content: `Any technical data collected is used exclusively to operate and improve this platform. We do not sell, trade, or otherwise transfer your information to outside parties. We do not use personal data for marketing purposes.`,
  },
  {
    title: 'Third-Party Services',
    content: `This site may load fonts from Google Fonts. Google's privacy policy governs any data collected through that service. We recommend reviewing Google's privacy practices at policies.google.com if you have concerns about font-loading requests.`,
  },
  {
    title: 'Content & Intellectual Property',
    content: `All food descriptions, cultural narratives, and editorial content on this platform are created for cultural preservation and educational purposes. Food imagery is used to illustrate the rich culinary heritage of Malaysia. If you believe any content infringes on your rights, please contact us so we can address your concern promptly.`,
  },
  {
    title: 'Data Retention',
    content: `Server log files are retained for a limited period for security and diagnostic purposes, after which they are deleted. We do not maintain persistent databases of user activity.`,
  },
  {
    title: 'Children\'s Privacy',
    content: `This platform is suitable for all ages. We do not knowingly collect personal information from children under 13. As this site does not require registration or data submission, no special handling of minors' data applies.`,
  },
  {
    title: 'Changes to This Policy',
    content: `We may update this Privacy Policy from time to time to reflect changes in technology or legal requirements. Any updates will be reflected on this page with a revised effective date. Continued use of the site after changes constitutes acceptance of the updated policy.`,
  },
  {
    title: 'Contact',
    content: `If you have questions or concerns about this Privacy Policy or how your information is handled, please reach out through the contact information available on this platform. We are committed to addressing privacy-related queries in a timely manner.`,
  },
];

export default function PrivacyPolicy({ onBack }: Props) {
  return (
    <div className="relative w-full min-h-screen overflow-y-auto bg-[#05050d] text-white">
      {/* Ambient background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-900/8 via-transparent to-red-900/8" />
        <div className="absolute inset-0"
          style={{ boxShadow: 'inset 0 0 300px rgba(0,0,0,0.6)' }} />
      </div>

      {/* Top stripe */}
      <div className="sticky top-0 z-30">
        <div className="flex h-1">
          {Array.from({ length: 28 }).map((_, i) => (
            <div key={i} className="flex-1" style={{
              background: i % 2 === 0 ? 'rgba(220,38,38,0.8)' : 'rgba(255,255,255,0.8)'
            }} />
          ))}
        </div>
        <div className="h-px bg-gradient-to-r from-transparent via-amber-400/60 to-transparent" />
        <div className="flex items-center px-6 py-4 backdrop-blur-md"
          style={{ background: 'rgba(5,5,13,0.85)' }}>
          <motion.button
            onClick={onBack}
            whileHover={{ x: -3 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 text-amber-400/70 hover:text-amber-400 transition-colors text-sm tracking-wider"
          >
            ← Back
          </motion.button>
          <span className="ml-4 text-white/20 text-xs tracking-widest uppercase">Privacy Policy</span>
        </div>
      </div>

      {/* Page content */}
      <div className="relative z-10 max-w-3xl mx-auto px-6 py-16">
        {/* Hero */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-14">
          <h1 className="text-5xl md:text-6xl font-bold mb-4"
            style={{ fontFamily: "'Playfair Display', serif",
              background: 'linear-gradient(135deg, #fde68a, #f59e0b, #d97706)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Privacy Policy
          </h1>
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-16 bg-gradient-to-r from-amber-400/60 to-transparent" />
          </div>
          <p className="text-white/40 text-sm tracking-wide">
            Effective date: May 2026
          </p>
          <p className="text-white/55 mt-4 leading-relaxed">
            This Privacy Policy describes how the Malaysia Food Culture platform handles
            information in connection with your use of this website. We are committed to
            transparency and respect for your privacy.
          </p>
        </motion.div>

        {/* Sections */}
        <div className="space-y-8">
          {sections.map(({ title, content }, i) => (
            <motion.section
              key={title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.07, duration: 0.6 }}
              className="pb-8 border-b"
              style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
              <h2 className="text-lg font-semibold mb-3 text-amber-400/90 tracking-wide">
                {i + 1}. {title}
              </h2>
              <p className="text-white/55 leading-relaxed text-sm">
                {content}
              </p>
            </motion.section>
          ))}
        </div>

        {/* Footer note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.7 }}
          className="text-center pt-10">
          <p className="text-white/20 text-xs tracking-widest">
            MALAYSIA TRULY ASIA • 真正的亚洲 • MALAYSIA BENAR-BENAR ASIA
          </p>
        </motion.div>
      </div>
    </div>
  );
}
