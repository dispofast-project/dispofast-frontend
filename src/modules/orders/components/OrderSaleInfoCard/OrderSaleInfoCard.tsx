import { Box, Typography } from "@mui/material";
import { Building2 } from "lucide-react";
import Dropdown from "../../../../shared/components/Dropdown/Dropdown";
import { BILLING_COMPANY_OPTIONS } from "../../constants/orderConstants";
import type { BillingCompany } from "../../types";

interface OrderSaleInfoCardProps {
  billingCompany: BillingCompany | "";
  onBillingCompanyChange: (company: BillingCompany | "") => void;
  description?: string;
}

const OrderSaleInfoCard = ({
  billingCompany,
  onBillingCompanyChange,
  description = "Selecciona la empresa que factura esta orden",
}: OrderSaleInfoCardProps) => {
  return (
    <Box className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <Box className="flex items-center gap-3 px-6 py-4 border-b border-gray-100">
        <Box className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
          <Building2 className="w-4 h-4 text-dispofast-primary" />
        </Box>
        <Box>
          <Typography variant="body1" className="font-semibold text-gray-800">
            Información de venta
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {description}
          </Typography>
        </Box>
      </Box>

      <Box className="px-6 py-5">
        <Dropdown
          label="Empresa que factura *"
          options={BILLING_COMPANY_OPTIONS}
          value={billingCompany}
          onChange={onBillingCompanyChange}
          placeholder="Seleccionar empresa..."
          fullWidth
        />
      </Box>
    </Box>
  );
};

export default OrderSaleInfoCard;
