"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

interface PaymentMethod {
  _id: string;
  name: string;
  account?: string;
  paymentLink?: string;
  qrCode?: string;
  instructions?: string;
}

export default function PayBillPage() {
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [loading, setLoading] = useState(true);
  const [customerId, setCustomerId] = useState("");
  const [amount, setAmount] = useState("");

  useEffect(() => {
    async function fetchPaymentMethods() {
      try {
        const res = await fetch("/api/payment-methods");
        const data = await res.json();
        setPaymentMethods(data);
      } catch (error) {
        console.error("Error fetching payment methods:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchPaymentMethods();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(
      "Payment processing would be implemented here. Customer ID: " +
        customerId +
        ", Amount: " +
        amount
    );
  };

  return (
    <div className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-4 text-center">Pay Your Bill</h1>
        <p className="text-center text-gray-600 mb-12">
          Quick and secure payment options
        </p>

        {/* Payment Form */}
        <div className="card-rounded bg-white p-8 shadow-md mb-8">
          <h2 className="text-2xl font-semibold mb-6 text-primary">
            Bill Payment
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Customer ID / Account Number
              </label>
              <input
                type="text"
                required
                value={customerId}
                onChange={(e) => setCustomerId(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Enter your customer ID"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Amount (BDT)
              </label>
              <input
                type="number"
                required
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Enter amount"
                min="0"
              />
            </div>
            <button
              type="submit"
              className="gradient-button text-white px-6 py-3 rounded-xl w-full"
            >
              Proceed to Payment
            </button>
          </form>
        </div>

        {/* Payment Methods */}
        <div>
          <h2 className="text-2xl font-semibold mb-6 text-center">
            Payment Methods
          </h2>
          {loading ? (
            <div className="text-center py-8">Loading payment methods...</div>
          ) : paymentMethods.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {paymentMethods.map((method) => (
                <div
                  key={method._id}
                  className="card-rounded bg-white p-6 shadow-md"
                >
                  <h3 className="text-xl font-semibold mb-4 text-primary">
                    {method.name}
                  </h3>
                  {method.account && (
                    <p className="text-gray-700 mb-2">
                      <span className="font-medium">Account:</span>{" "}
                      {method.account}
                    </p>
                  )}
                  {method.qrCode && (
                    <div className="mb-4">
                      <Image
                        src={method.qrCode}
                        alt={`${method.name} QR Code`}
                        width={200}
                        height={200}
                        className="mx-auto rounded-lg"
                      />
                    </div>
                  )}
                  {method.paymentLink && (
                    <a
                      href={method.paymentLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline mb-4 block"
                    >
                      Pay via {method.name} →
                    </a>
                  )}
                  {method.instructions && (
                    <p className="text-sm text-gray-600 mt-4">
                      {method.instructions}
                    </p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              No payment methods available at the moment.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

