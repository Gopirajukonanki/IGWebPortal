"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useSessionStorage } from "@/app/utils/useSessionStorage";
import axios from "axios";
import { useRouter } from "next/navigation";
import { Button } from "@mui/material";

export default function Step3({ resData, purchaseInfo }) {
  const session = useSessionStorage(); 
  const router = useRouter();

  // Session values
  const purchaseBy = session?.name || "";
  const userId = session?.userId || null;
  console.log("userId", userId);

  // Env values (must be prefixed with NEXT_PUBLIC_)
  const apiRoute = process.env.NEXT_PUBLIC_API_ROUTE;
  const razorpayKey = process.env.NEXT_PUBLIC_RAZORPAY_KEY;

  // Local state
  const [newOrderId, setNewOrderId] = useState("");
  const [projectName, setProjectName] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [incomingCoupon, setIncomingCoupon] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [data, setData] = useState(null);

  // --------------------------
  // Promo Code Handler
  // --------------------------
  const handleApplyPromo = () => {
    if (!incomingCoupon) return;

    if (!promoCode.trim()) {
      setSuccess("");
      setError("Please enter a promo code.");
      return;
    }

    if (promoCode !== incomingCoupon) {
      setSuccess("");
      setError("Please enter the correct Promo code.");
    } else {
      setError("");
      setSuccess("Coupon Applied Successfully");
      setAppliedCoupon(promoCode);
    }
  };

  // --------------------------
  // Fetch Order Details
  // --------------------------
  useEffect(() => {
    if (!userId || !apiRoute) return;

    const fetchNewOrderId = async () => {
      try {
        const response = await fetch(`${apiRoute}/purchasedetail`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId }),
        });

        const result = await response.json();
        if (result?.Data) {
          setIncomingCoupon(result.Data.coupon || "");
          setData(result.Data);
          setNewOrderId(result.Data.order_id || "");
          setProjectName(result.Data.project_name || "");
        }
      } catch (err) {
        console.error("Error fetching order:", err);
      }
    };

    fetchNewOrderId();
  }, [userId, apiRoute]);

  // --------------------------
  // Razorpay Loader
  // --------------------------
  function loadScript(src) {
    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = src;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  }

  // --------------------------
  // Razorpay Payment
  // --------------------------
  async function displayRazorpay() {
    const res = await loadScript("https://checkout.razorpay.com/v1/checkout.js");
    if (!res) {
      alert("Razorpay SDK failed to load. Are you online?");
      return;
    }

    const options = {
      key: razorpayKey,
      amount: parseFloat(resData?.amount || 0) * 100,
      currency: "INR",
      name: purchaseBy,
      description: purchaseBy,
      image: "/images/logo-black.png",
      order_id: newOrderId,
      handler: async function (response) {
        const payload = {
          userId,
          orderId: resData?.orderId,
          type: "project",
          seeds_redeem: 0,
          to_pay: data?.finalAmount || 0,
          order_id: newOrderId,
          razorpay_payment_id: response.razorpay_payment_id,
          razorpay_order_id: response.razorpay_order_id,
          razorpay_signature: response.razorpay_signature,
        };

        const result = await axios.post(`${apiRoute}/buytree`, payload);
        if (result?.data?.Status === true) {
          router.push("/thankyou");
        }
      },
      prefill: {
        name: purchaseBy,
        email: purchaseInfo?.email,
        contact: purchaseInfo?.phone,
      },
      notes: { address: "" },
      theme: { color: "#61dafb" },
    };

    const paymentObject = new window.Razorpay(options);
    paymentObject.open();
  }

  // --------------------------
  // Coupon-only Payment
  // --------------------------
  async function noDisplayRazorpay() {
    const payload = {
      userId,
      orderId: resData?.orderId,
      type: "project",
      seeds_redeem: 0,
      to_pay: data?.finalAmount || 0,
      coupon: appliedCoupon,
    };

    const result = await axios.post(`${apiRoute}/buytree`, payload);
    if (result?.data?.Status === true) {
      setAppliedCoupon("");
      router.push("/thankyou");
    }
  }

  // --------------------------
  // Final Proceed Handler
  // --------------------------
  const ProceedAction = () => {
    if (appliedCoupon) {
      noDisplayRazorpay();
    } else {
      displayRazorpay();
    }
  };

  // --------------------------
  // UI
  // --------------------------
  return (
    <div
      className="plant_cover_box "
      style={{
        backgroundColor: "white",
        padding: "10px",
        borderRadius: "15px",
        display: "flex",
        alignItems: "flex-start",
        columnGap: "16px",
        rowGap: "16px",
        flexWrap: "wrap",
        maxWidth: "1200px",
        margin: "0 auto",
        width: "100%",
      }}
    >
      {/* Left Section */}
      <div
        className="step3_left"
        style={{ flex: "1 1 55%", minWidth: "360px", marginRight: "4px" }}
      >
        <div className="step2_left_img">
          <Image src="/images/gift-tree.png" alt="plant tree" fill />
        </div>
        <div className="step3_left_txt">
          <span>Order ID</span>
          <h3>{resData?.orderId}</h3>
          <p>Purchased Date : <b>{resData?.today}</b></p>
          <p>Project : <b>{projectName}</b></p>

          {/* Promo Section */}
          <div style={{ display: "flex", gap: "10px", margin: "20px 0 10px" }}>
            <input
              type="text"
              placeholder="Enter Promo Code"
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              style={{
                border: "1px dashed gray",
                borderRadius: "15px",
                width: "100%",
                color: "black",
                backgroundColor: "white",
                fontSize: "14px",
              }}
            />
            <Button
              onClick={handleApplyPromo}
              style={{
                borderRadius: "11px",
                maxWidth: "200px",
                color: "white",
                backgroundColor: "#009933",
                fontSize: "14px",
                padding: "0 30px",
              }}
            >
              Apply
            </Button>
          </div>

          {error && <p style={{ color: "red", fontSize: "12px" }}>{error}</p>}
          {success && <p style={{ color: "green", fontSize: "12px" }}>{success}</p>}
        </div>
      </div>

      {/* Right Section */}
      <div
        className="step3_right"
        style={{
          padding: "10px",
          marginLeft: 0,
          flex: "0 0 380px",
          width: "100%",
          maxWidth: "420px",
        }}
      >
        <div className="step3_right_treeDetail">
          <div className="detail-header"><p><b>Tree Detail</b></p></div>
          <div className="detail-body">
            <p>
              <span>Total Trees :</span>
              <span><b>{resData?.qty} Trees</b></span>
            </p>
          </div>
        </div>

        <div className="step3_right_treeDetail">
          <div className="detail-header"><p><b>Owner Details</b></p></div>
          <div className="detail-body">
            <p><span>Purchased By :</span><b>{purchaseBy}</b></p>
            <p><span>Purchased For :</span><b>{purchaseInfo?.name}</b></p>
            <p><span>Mobile Number :</span><b>+91 {purchaseInfo?.phone}</b></p>
            <p><span>Email :</span><b>{purchaseInfo?.email}</b></p>
          </div>
        </div>

        <div className="step3_right_total">
          <p>Total Price : ₹ {data?.item_price || resData?.amount}</p>
          <span>{resData?.qty} x {data?.per_tree || "-"}</span>
          <p><b>To be Paid : ₹ {data?.finalAmount || resData?.amount}</b></p>
        </div>

        <button className="btn-circle" style={{ maxWidth: "200px" }} onClick={ProceedAction}>
          Proceed to Pay
        </button>
      </div>
    </div>
  );
}
