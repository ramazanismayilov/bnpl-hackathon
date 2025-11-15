import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiX,
  FiArrowRight,
  FiCheckCircle,
  FiAlertTriangle,
  FiLoader
} from "react-icons/fi";

const CreditCheckModal: React.FC<any> = ({ isOpen, setIsOpen }) => {
  const [step, setStep] = useState(1);
  const [isApproved, setIsApproved] = useState<boolean | null>(null);
  const [requestedAmount, setRequestedAmount] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const nextStep = () => {
    // Step 2 → Amount validation
    if (step === 2) {
      if (!requestedAmount || Number(requestedAmount) <= 0) {
        alert("Please enter a valid amount.");
        return;
      }
    }

    // Step 3 → Loading + decision
    if (step === 3) {
      setIsLoading(true);

      setTimeout(() => {
        const approved = Math.random() > 0.4; // 60% approval chance
        setIsApproved(approved);
        setIsLoading(false);
        setStep(4);
      }, 2000);

      return;
    }

    setStep(step + 1);
  };

  const resetModal = () => {
    setStep(1);
    setRequestedAmount("");
    setIsApproved(null);
    setIsLoading(false);
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        key="modal-bg"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
      >
        <motion.div
          key="modal"
          initial={{ opacity: 0, scale: 0.8, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ duration: 0.25 }}
          className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 relative"
        >
          {/* CLOSE */}
          <button
            onClick={resetModal}
            className="absolute top-3 right-3 text-gray-500 hover:text-gray-700"
          >
            <FiX size={24} />
          </button>

          <h2 className="text-2xl font-bold text-gray-900 mb-4 text-center">
            {step < 4 ? "Check Your Credit Limit" : "Your Result"}
          </h2>

          {/* STEP INDICATORS */}
          <div className="flex justify-center gap-2 mb-6">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`w-3 h-3 rounded-full ${
                  step === s ? "bg-indigo-600" : "bg-gray-300"
                }`}
              />
            ))}
          </div>

          {/* CONTENT */}
          <div className="min-h-[150px] flex items-center justify-center text-center px-4">

            {/* STEP 1 */}
            {step === 1 && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                We’ll quickly analyze your financial habits to estimate a safe credit limit.
              </motion.p>
            )}

            {/* STEP 2 → USER INPUT */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="w-full"
              >
                <p className="mb-3 text-gray-700 font-medium">
                  How much credit do you want?
                </p>

                <input
                  type="number"
                  value={requestedAmount}
                  onChange={(e) => setRequestedAmount(e.target.value)}
                  placeholder="Enter amount (USD)"
                  className="w-full px-4 py-3 border rounded-lg text-gray-700 focus:ring-2 focus:ring-indigo-500 outline-none"
                />

                <p className="text-xs text-gray-400 mt-2">
                  Our AI will verify if this amount is safe for you.
                </p>
              </motion.div>
            )}

            {/* STEP 3 → LOADING */}
            {step === 3 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                {isLoading ? (
                  <div className="flex flex-col items-center">
                    <FiLoader className="animate-spin text-indigo-600" size={48} />
                    <p className="mt-4 text-gray-600">
                      Checking your personalized credit limit…
                    </p>
                  </div>
                ) : (
                  <p>Preparing results…</p>
                )}
              </motion.div>
            )}

            {/* STEP 4 → RESULT */}
            {step === 4 && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                {isApproved ? (
                  <div>
                    <FiCheckCircle className="mx-auto text-green-500" size={50} />
                    <h3 className="text-xl font-bold mt-3 text-gray-900">
                      Approved!
                    </h3>

                    <p className="text-gray-600 mt-2">Your requested amount:</p>
                    <p className="text-xl font-semibold text-gray-900">
                      ${requestedAmount}
                    </p>
                    <button
                      className="mt-6 w-full py-3 bg-indigo-600 text-white rounded-lg font-semibold"
                      onClick={resetModal}
                    >
                      Done
                    </button>
                  </div>
                ) : (
                  <div>
                    <FiAlertTriangle className="mx-auto text-red-500" size={50} />

                    <h3 className="text-xl font-bold mt-3 text-gray-900">
                      Not Approved
                    </h3>

                    <p className="text-gray-600 mt-2">
                      But here’s a safe recommended amount:
                    </p>

                    {/* SAFE RECOMMENDED AMOUNT */}
                    {(() => {
                      const recommended = Math.max(
                        20,
                        Math.floor(
                          Number(requestedAmount) * (0.3 + Math.random() * 0.4)
                        )
                      );

                      return (
                        <p className="text-3xl font-bold text-orange-500 mt-2">
                          ${recommended}
                        </p>
                      );
                    })()}

                    <button
                      className="mt-6 w-full py-3 bg-gray-800 text-white rounded-lg font-semibold"
                      onClick={resetModal}
                    >
                      Try Again Later
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </div>

          {/* NEXT BUTTON */}
          {step < 4 && !isLoading && (
            <motion.button
              onClick={nextStep}
              className="w-full mt-4 py-3 bg-indigo-600 text-white font-semibold rounded-lg flex items-center justify-center gap-2"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Continue <FiArrowRight />
            </motion.button>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default CreditCheckModal;
