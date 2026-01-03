"use client";

import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import { Layout, Card, Typography } from "antd";

const { Content } = Layout;
const { Title } = Typography;

export default function CalendarView({ trip }: { trip: any }) {
    const events = trip.stops.flatMap((stop: any) => {
        // Stop event (City stay)
        const stopEvent = {
            title: `Stay in ${stop.city_name}`,
            start: stop.arrival_date,
            end: stop.departure_date,
            color: "#1890FF", // Turquoise
            allDay: true,
        };

        // Activity events
        const activityEvents = stop.activities.map((ta: any) => ({
            title: ta.activity.name,
            start: ta.date ? `${ta.date.split("T")[0]}T${ta.time || "00:00:00"}` : stop.arrival_date,
            color: "#00EB5B", // Green
            textColor: "#002B11",
        }));

        return [stopEvent, ...activityEvents];
    });

    return (
        <Content style={{ padding: "48px 24px", maxWidth: 1200, margin: "0 auto" }}>
            <Title level={2} style={{ marginBottom: 32, color: "#002B11" }}>Trip Calendar: {trip.title}</Title>
            <Card bordered={false} style={{ borderRadius: 12, padding: 24 }}>
                <FullCalendar
                    plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
                    initialView="dayGridMonth"
                    headerToolbar={{
                        left: "prev,next today",
                        center: "title",
                        right: "dayGridMonth,timeGridWeek,timeGridDay",
                    }}
                    initialDate={trip.start_date}
                    events={events}
                    height="auto"
                    eventDisplay="block"
                />
            </Card>
        </Content>
    );
}
