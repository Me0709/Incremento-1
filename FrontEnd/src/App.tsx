import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "sonner";

import Layout from "./components/Layout";
import EquipmentPage from "./features/equipment/pages/EquipmentPage";
import EquipmentForm from "./features/equipment/components/EquipmentForm";

function App() {
  return (
    <BrowserRouter>
      <Toaster position="top-right" richColors closeButton />

      <Layout>
        <Routes>
          <Route path="/" element={<Navigate to="/equipment" replace />} />

          <Route path="/equipment" element={<EquipmentPage />} />
          <Route path="/equipment/new" element={<EquipmentForm />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
