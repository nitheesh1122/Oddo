"use client";

import { Typography, Layout } from "antd";
import Footer from "@/components/Footer";

const { Title, Paragraph, Text } = Typography;

export default function PrivacyPage() {
    return (
        <div style={{ minHeight: "100vh", background: "white" }}>
            <div style={{ maxWidth: 800, margin: "0 auto", padding: "120px 24px 80px" }}>
                <Title style={{ fontFamily: "var(--font-playfair)", fontSize: "3rem", marginBottom: 48 }}>Privacy Policy</Title>

                <div style={{ fontSize: 16, lineHeight: 1.8, color: "#374151" }}>
                    <Paragraph>
                        Last updated: January 1, 2024
                    </Paragraph>

                    <Paragraph>
                        At GlobeTrotter, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our mobile application.
                    </Paragraph>

                    <Title level={3} style={{ marginTop: 40 }}>1. Information We Collect</Title>
                    <Paragraph>
                        We collect information that you provide directly to us when you register for an account, create a profile, plan a trip, or communicate with us. This may include your name, email address, and travel preferences.
                    </Paragraph>

                    <Title level={3} style={{ marginTop: 40 }}>2. How We Use Your Information</Title>
                    <Paragraph>
                        We use the information we collect to provide, maintain, and improve our services, to process your transactions, to send you related information, and to communicate with you.
                    </Paragraph>

                    <Title level={3} style={{ marginTop: 40 }}>3. Sharing of Information</Title>
                    <Paragraph>
                        We do not share your personal information with third parties except as described in this policy. We may share information with vendors, consultants, and other service providers who need access to such information to carry out work on our behalf.
                    </Paragraph>

                    <Title level={3} style={{ marginTop: 40 }}>4. Security</Title>
                    <Paragraph>
                        We take reasonable measures to help protect information about you from loss, theft, misuse, and unauthorized access, disclosure, alteration, and destruction.
                    </Paragraph>

                    <Title level={3} style={{ marginTop: 40 }}>5. Contact Us</Title>
                    <Paragraph>
                        If you have any questions about this Privacy Policy, please contact us at privacy@globetrotter.com.
                    </Paragraph>
                </div>
            </div>

            <Footer />
        </div>
    );
}
