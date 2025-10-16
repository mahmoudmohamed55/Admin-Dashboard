import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Fade,
  Stack,
  Typography,
} from "@mui/material";
import Header from "../Components/Header";
import { GridExpandMoreIcon } from "@mui/x-data-grid";

export default function Faq() {
  return (
    <Box>
      <Header
        Tittle="FAQ"
        subTitle="Frequently Asked Questions About the Admin Dashboard"
      />

      <Stack direction={"column"} gap={2} mt={2}>
        <Accordion defaultExpanded>
          <AccordionSummary
            expandIcon={<GridExpandMoreIcon />}
            aria-controls="panel1-content"
            id="panel1-header"
          >
            <Typography component="span" fontWeight={600}>
              How can I log in to the dashboard?
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            You can log in using your registered email and password. If you
            forgot your password, click on **“Forgot Password?”** and follow the
            steps to reset it.
          </AccordionDetails>
        </Accordion>

        <Accordion>
          <AccordionSummary
            expandIcon={<GridExpandMoreIcon />}
            aria-controls="panel2-content"
            id="panel2-header"
          >
            <Typography component="span" fontWeight={600}>
              How do I add a new user to the system?
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            Go to the **Users** page from the sidebar, then click **“Add New
            User”**. Fill in the required fields such as name, email, and role,
            then click **Save**.
          </AccordionDetails>
        </Accordion>

        <Accordion>
          <AccordionSummary
            expandIcon={<GridExpandMoreIcon />}
            aria-controls="panel3-content"
            id="panel3-header"
          >
            <Typography component="span" fontWeight={600}>
              What are the different user roles available?
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            There are typically three main roles: - **Admin:** Full access to
            all pages and settings. - **Editor:** Can edit content and manage
            users but cannot change system settings. - **Viewer:** Can only view
            data without making any changes.
          </AccordionDetails>
        </Accordion>

        <Accordion>
          <AccordionSummary
            expandIcon={<GridExpandMoreIcon />}
            aria-controls="panel4-content"
            id="panel4-header"
          >
            <Typography component="span" fontWeight={600}>
              How can I add or delete events from the calendar?
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            To add an event, simply click on a date in the calendar, enter a
            title in the popup, and save. To delete, click on an existing event
            and confirm the deletion.
          </AccordionDetails>
        </Accordion>

        <Accordion>
          <AccordionSummary
            expandIcon={<GridExpandMoreIcon />}
            aria-controls="panel5-content"
            id="panel5-header"
          >
            <Typography component="span" fontWeight={600}>
              How do I manage or view user contacts?
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            Navigate to the **Contacts** section. There you can view, filter,
            and manage all user contact information. You can also export the
            contacts as a CSV file if needed.
          </AccordionDetails>
        </Accordion>

        <Accordion>
          <AccordionSummary
            expandIcon={<GridExpandMoreIcon />}
            aria-controls="panel6-content"
            id="panel6-header"
          >
            <Typography component="span" fontWeight={600}>
              Can I export reports or analytics?
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            Yes! Go to the **Reports** section and click the **Export** button.
            You can export data as **PDF**, **Excel**, or **CSV** format.
          </AccordionDetails>
        </Accordion>

        <Accordion>
          <AccordionSummary
            expandIcon={<GridExpandMoreIcon />}
            aria-controls="panel7-content"
            id="panel7-header"
          >
            <Typography component="span" fontWeight={600}>
              How can I update my profile or system settings?
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            Click your avatar at the top-right corner, then choose **Profile**
            or **Settings**. You can update personal information, change your
            password, or modify system preferences from there.
          </AccordionDetails>
        </Accordion>

        <Accordion>
          <AccordionSummary
            expandIcon={<GridExpandMoreIcon />}
            aria-controls="panel8-content"
            id="panel8-header"
          >
            <Typography component="span" fontWeight={600}>
              How can I contact support if something goes wrong?
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            You can reach our support team through the **Help & Support** page
            in the sidebar or by emailing **support@admindashboard.com**. We
            usually respond within 24 hours.
          </AccordionDetails>
        </Accordion>
      </Stack>
    </Box>
  );
}
