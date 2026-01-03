import type { ThemeConfig } from "antd";

const theme: ThemeConfig = {
    token: {
        fontSize: 14,
        colorPrimary: "#047857", // Deep Emerald
        colorSuccess: "#10B981",
        colorWarning: "#F59E0B", // Warm Amber
        colorError: "#EF4444",
        colorInfo: "#3B82F6",
        colorTextBase: "#1F2937", // Cool Gray 800
        colorBgBase: "#FFFFFF",
        colorBorder: "#E5E7EB",
        colorBgContainer: "#FFFFFF",
        borderRadius: 12,
        fontFamily: "var(--font-inter)",
    },
    components: {
        Button: {
            colorPrimary: "#047857",
            algorithm: true,
            borderRadius: 9999, // Pill shape
            controlHeight: 40,
            boxShadow: "0 4px 14px 0 rgba(4, 120, 87, 0.39)",
        },
        Layout: {
            headerBg: "rgba(255, 255, 255, 0.8)", // Glassmorphism base
            bodyBg: "#F3F4F6", // Cool Gray 100
        },
        Menu: {
            itemColor: "#374151",
            itemSelectedColor: "#047857",
            itemHoverColor: "#047857",
            itemBg: "transparent",
        },
        Card: {
            colorBgContainer: "rgba(255, 255, 255, 0.8)", // Glassmorphism
            borderRadiusLG: 16,
            boxShadowTertiary: "0 10px 30px -10px rgba(0,0,0,0.1)",
        },
        Typography: {
            fontFamilyCode: "var(--font-playfair)", // Use Playfair for headings via specific class/style if needed, or globally here
        }
    },
};

export default theme;
