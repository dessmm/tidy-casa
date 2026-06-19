import EasyPostClient from "@easypost/api";

const easypostApiKey = process.env.EASYPOST_API_KEY || "ezpost_test_placeholder";
export const easypost = new EasyPostClient(easypostApiKey);

export type ShippingRatesInput = {
  street1: string;
  street2?: string;
  city: string;
  state: string;
  zip: string;
  country: string;
};

export async function getShippingRates(toAddress: ShippingRatesInput, weightOz: number = 16) {
  // If API key is not configured or is a placeholder, return simulated shipping rates
  if (!process.env.EASYPOST_API_KEY || process.env.EASYPOST_API_KEY.includes("placeholder")) {
    console.warn("EasyPost: Using simulated shipping rates due to missing/placeholder key.");
    
    // Different rates for US (domestic) vs international
    const isUS = toAddress.country.toUpperCase() === "US";
    return [
      {
        id: "rate_sim_standard",
        service: "Standard Shipping",
        carrier: "USPS",
        rate: isUS ? "4.99" : "9.99",
        delivery_days: isUS ? 5 : 10,
      },
      {
        id: "rate_sim_express",
        service: "Express Shipping",
        carrier: "DHL",
        rate: isUS ? "12.99" : "24.99",
        delivery_days: isUS ? 2 : 5,
      }
    ];
  }

  try {
    const shipment = await easypost.Shipment.create({
      to_address: {
        street1: toAddress.street1,
        street2: toAddress.street2,
        city: toAddress.city,
        state: toAddress.state,
        zip: toAddress.zip,
        country: toAddress.country,
      },
      from_address: {
        company: "Tidy Casa Fulfillment",
        street1: "1314 East Sinto Ave",
        city: "Spokane",
        state: "WA",
        zip: "99202",
        country: "US",
        phone: "509-555-0199",
      },
      parcel: {
        weight: weightOz, // in ounces
      },
    });

    return (shipment.rates || []).map((r: { id: string; service: string; carrier: string; rate: string; delivery_days: number | null }) => ({
      id: r.id,
      service: r.service,
      carrier: r.carrier,
      rate: r.rate,
      delivery_days: r.delivery_days,
    }));
  } catch (error) {
    console.error("EasyPost Error, falling back to simulation:", error);
    const isUS = toAddress.country.toUpperCase() === "US";
    return [
      {
        id: "rate_fallback_standard",
        service: "Standard Shipping",
        carrier: "USPS",
        rate: isUS ? "5.99" : "12.99",
        delivery_days: isUS ? 5 : 12,
      }
    ];
  }
}
