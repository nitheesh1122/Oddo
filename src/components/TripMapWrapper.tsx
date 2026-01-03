"use client";

import dynamic from "next/dynamic";
import { Spin } from "antd";

const TripMap = dynamic(() => import("./TripMap"), {
    ssr: false,
    loading: () => <div style={{ height: "100%", display: "flex", justifyContent: "center", alignItems: "center" }}><Spin size="large" /></div>
});

export default function TripMapWrapper({ stops }: { stops: any[] }) {
    return <TripMap stops={stops} />;
}
