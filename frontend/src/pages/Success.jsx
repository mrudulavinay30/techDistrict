import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";

export default function Success() {
    return (
        <>
            <Navbar />
            <div
                style={{
                    height: "80vh",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#EAEDED"
                }}
            >
                <div style={{
                    backgroundColor: "white",
                    padding: "40px",
                    borderRadius: "4px",
                    textAlign: "center",
                    boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
                }}>
                    <h1 style={{ color: "#007185", marginBottom: "20px" }}>Order Successful!</h1>
                    <p style={{ fontSize: "18px", marginBottom: "30px" }}>Your order is being prepared and will be shipped soon.</p>
                    <Link to="/">
                        <button style={{
                            padding: "10px 20px",
                            backgroundColor: "#f0c14b",
                            border: "1px solid #a88734",
                            borderRadius: "2px",
                            cursor: "pointer",
                            fontWeight: "500"
                        }}>
                            Go to Homepage
                        </button>
                    </Link>
                </div>
            </div>
        </>
    );
}
