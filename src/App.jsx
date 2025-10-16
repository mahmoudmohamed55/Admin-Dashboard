import Contact from "./Pages/Contacts";
import Dashboard from "./Components/Dashboard";
import { Route, Routes } from "react-router-dom";
import Home from "./Pages/Home/Home";
import Team from "./Pages/Team";
import Invoices from "./Pages/invoices";
import Form from "./Pages/form";
import Calendar from "./Pages/Calender";
import Faq from "./Pages/Faq";
import BarChart from "./Pages/barChart";
import PieChart from "./Pages/BieChart";
import LineChart from "./Pages/lineChart";
import Geography from "./Pages/geography";
import NotFound from "./Pages/notFound";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />}>
        <Route index element={<Home />} />
              <Route path="team" element={<Team />} />

      <Route path="contacts" element={<Contact />} />
      <Route path="invoices" element={<Invoices />} />
      <Route path="form" element={<Form />} />
      <Route path="calendar" element={<Calendar />} />
      <Route path="faq" element={<Faq />} />
      <Route path="bar" element={<BarChart />} />
      <Route path="pie" element={<PieChart />} />
      <Route path="line" element={<LineChart />} />
      <Route path="geography" element={<Geography />} />




      <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
