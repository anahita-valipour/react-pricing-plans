import Plancard from "./components/Plancard";
import { useState } from "react";
import { FaMinus, FaPlus } from "react-icons/fa6";
import "./App.css";
function App() {
  const [selectedPlan, setselectedPlan] = useState("");
  const [username, setUsername] = useState("");
  const [bilingToggle, setBilingToggle] = useState("monthly");
  const [isOpen, setIsopen] = useState(false);
  const [openIndex, setOpenIndex] = useState(null);
  // const[count,setCount]=useState(0)
  function handeleselectedplan(newPlan) {
    setselectedPlan(newPlan);
  }
  const faqs = [
  {
    question: "Is there a difference between our app and a traditional bank?",
    answer:
      "Yes, we are a subscription-based financial solution with more flexibility.",
  },
  {
    question: "Who can open an account?",
    answer: "Anyone over 18 with valid ID.",
  },
  {
    question: "How to open an account?",
    answer: "Just sign up and follow the KYC process.",
  },
  {
    question: "What if I withdraw money abroad?",
    answer: "International withdrawals are fully supported with small fees.",
  },
  {
    question: "Can I cancel or switch my plan anytime?",
    answer:
      "Yes, you can upgrade, downgrade or cancel anytime from your profile.",
  },
];

  return (
    <>
      <h1>{selectedPlan ? `selected:${selectedPlan}` : "not your select"}</h1>
      <div className="username">
        <input
          className={
            username.length > 15 ? "username-input long" : "username-input"
          }
          type="text"
          placeholder="enter your name"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <p className="username-preview">
          {username.length >= 3 && <span>yourname:{username}</span>}
        </p>
        {username.length > 0 && username.length < 3 && (
          <p className="error-message">
            name is too short (at least 3 characters requid)
          </p>
        )}
      </div>
      <div className="bilingToggle">
        <button
          onClick={() => setBilingToggle("monthly")}
          className={bilingToggle === "monthly" ? "active" : " "}
          bilingToggle={bilingToggle}
        >
          monthly
        </button>
        <button
          onClick={() => setBilingToggle("yearly")}
          bilingToggle={bilingToggle === "yearly" ? "active" : " "}
        >
          yearly
        </button>

      </div>
      <div className="container">
        <Plancard
          title="bacic Plan"
          price={bilingToggle==="monthly"?14:59}
          desc="2 training seasens"
          textButton="join memberShip"
          handeleselected={() => handeleselectedplan("Basic Plan")}
          isActive={selectedPlan === "Basic Plan"}
        />
        <Plancard
          title="Premium Plan"
          price={bilingToggle==="monthly"?74:29}
          desc="8 coaching seasens"
          textButton="start my literal"
          handeleselected={() => handeleselectedplan("Premium Plan")}
          isActive={selectedPlan === "Premium Plan"}
        />
        <Plancard
          title="standard Plan"
          price={bilingToggle==="monthly"?14:59}
          desc="4 training seasens"
          textButton="join memberShip"
          handeleselected={() => handeleselectedplan("standard Plan")}
          isActive={selectedPlan === "standard Plan"}
        />
      </div>
      <div className="faq">
        <h2>frequently Asked Questions</h2>
        <div className="termes-box">
          <button onClick={() => setIsopen(!isOpen)}>
            {isOpen ? "hide Terms" : "show Terms"}
          </button>
          {isOpen && (
            <div className="terms-content">
              <p>
                By subscribing ,you agree to your terms and conditions incloding
                data privacy and refund policy
              </p>
            </div>
          )}
        </div>
        {faqs.map((item,index)=>
        (<div className="faq-item" key={index} onClick={()=>setOpenIndex(openIndex===index?null:index)}>
<div  className="faq-question">{item.question}
  <span className="faq-toggle">{openIndex === index ? <FaMinus /> : <FaPlus />}</span>
</div>
{openIndex===index&&(<div  className="faq-answer">{item.answer}</div>)}
        </div>))}
      </div>
      {selectedPlan && username && (
        <div style={{ textAlign: "center" }}>
          <button className="confirm-button">confirm your plan</button>
        </div>
      )}
    </>
  );
}

export default App;
