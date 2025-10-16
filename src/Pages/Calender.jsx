import React, { useState } from "react";
import { formatDate } from "@fullcalendar/core";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";
import listPlugin from "@fullcalendar/list";
import {
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  Paper,
  Typography,
} from "@mui/material";
import Swal from "sweetalert2";
import Header from "../Components/Header";

export default function Calendar() {
  const [weekendsVisible, setWeekendsVisible] = useState(true);
  const [currentEvents, setCurrentEvents] = useState([]);
  const [events, setEvents] = useState([
    { id: "1", title: "Meeting with team", date: "2025-10-14" },
    { id: "2", title: "Doctor Appointment", date: "2025-10-17" },
    { id: "3", title: "Dinner with friends", date: "2025-10-18" },
    { id: "4", title: "Birthday Party", date: "2025-10-24" },
  ]);

  function handleWeekendsToggle() {
    setWeekendsVisible(!weekendsVisible);
  }

  let eventGuid = 0;
  function createEventId() {
    return String(eventGuid++);
  }

  async function handleDateSelect(selectInfo) {
    const { value: title } = await Swal.fire({
      title: "Add Event Title",
      input: "text",
      inputPlaceholder: "Enter event title",
      showCancelButton: true,
      confirmButtonText: "Save",
      cancelButtonText: "Cancel",

      inputValidator: (value) => {
        if (!value) {
          return "Please enter an event title";
        }
      },
    });

    if (title) {
      setEvents((prev) => [
        ...prev,
        {
          id: createEventId(),
          title,
          date: selectInfo.startStr,
        },
      ]);

      Swal.fire({
        icon: "success",
        title: "Event Added!",
        text: `The event "${title}" was successfully created.`,
        timer: 1500,
        showConfirmButton: false,
      });
    }
  }

  async function handleEventClick(clickInfo) {
    const result = await Swal.fire({
      title: "Delete Event?",
      text: `Are you sure you want to delete "${clickInfo.event.title}"?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });

    if (result.isConfirmed) {
      clickInfo.event.remove();
      Swal.fire({
        icon: "success",
        title: "Deleted!",
        text: "The event was removed successfully.",
        timer: 1200,
        showConfirmButton: false,
      });
    }
  }

  function handleEvents(events) {
    setCurrentEvents(events);
  }

  function renderEventContent(eventInfo) {
    return (
      <>
        <b>{eventInfo.timeText}</b> <i>{eventInfo.event.title}</i>
      </>
    );
  }

  function renderSidebarEvent(event) {
    return (
      <li key={event.id}>
        <b>
          {formatDate(event.start, {
            year: "numeric",
            month: "short",
            day: "numeric",
          })}
        </b>{" "}
        <i>{event.title}</i>
      </li>
    );
  }

  return (
    <>
      <Header Tittle="CALENDAR" subTitle="List of Events" />
      <Box
        sx={{
          display: "flex",
          height: "100%",
          flexDirection: {
            xs: "column",
            sm: "row",
          },
        }}
        className="demo-app"
      >
        <Paper className="demo-app-sidebar" sx={{ p: 2 , }}>
          <Typography
            variant="h5"
            color="info.light"
            mt={2}
            style={{ textAlign: "center" }}
          >
            All Events ({currentEvents.length})
          </Typography>

          <ul>{currentEvents.map(renderSidebarEvent)}</ul>

          <FormControlLabel
            sx={{ mt: 2, justifyContent: "center", width: "100%" }}
            onClick={handleWeekendsToggle}
            control={<Checkbox defaultChecked />}
            label="Show Weekends"
          />
        </Paper>

        <Box sx={{ flex: 1 }} className="demo-app-main">
          <FullCalendar
            plugins={[
              dayGridPlugin,
              timeGridPlugin,
              interactionPlugin,
              listPlugin,
            ]}
            headerToolbar={{
              left: "prev,next today",
              center: "title",
              right: "dayGridMonth,timeGridWeek,timeGridDay,listWeek",
            }}
            initialView="dayGridMonth"
            editable={true}
            selectable={true}
            selectMirror={true}
            dayMaxEvents={true}
            weekends={weekendsVisible}
            select={handleDateSelect}
            eventContent={renderEventContent}
            eventClick={handleEventClick}
            eventsSet={handleEvents}
            events={events}
          />
        </Box>
      </Box>
    </>
  );
}
