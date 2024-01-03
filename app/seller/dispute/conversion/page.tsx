import React, { useState } from "react";
import { DialogBox } from "../../../../components/dialog/page";
import Inputs from "../../../../components/input/page";
import SubHeader from "../../../../components/subheader/page";
import { validateRequiredField } from "../../../../helpers/formValidation";

const ConversionPage = () => {
  const orderId = "9999-111111-9999";
  const [reasonTouched, setReasonTouched] = useState(false);
  const [formData, setFormData] = useState({ reason: "" });
  const [formErrors, setFormErrors] = useState({ reason: "" });
  const handleInputChange = (key: string, value: any) => {
    setReasonTouched(true);
    setFormData((prevData) => ({ ...prevData, [key]: value }));
    let errorMessage = "";

    if (key === "reason") {
      errorMessage = validateRequiredField(value);
    }
    setFormErrors((prevErrors) => ({ ...prevErrors, [key]: errorMessage }));
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.reason && !formErrors.reason) {
      console.log(formData);
    }
  };
  return (
    <div>
      <div className="flex items-center">
        <SubHeader title={orderId} />
        <div>
            <div className="flex items-center">
                <SubHeader title={orderId} />
                <div>
                    <DialogBox
                        buttonLabel="Close Dispute"
                        buttonStyle="rounded-3xl"
                        dialogTitle="Close Dispute"
                        cancelButtonLabel="Cancel"
                        contentData={
                            <div className="p-5">
                                <Inputs
                                    className="w-full"
                                    label="Reason *"
                                    placeholder="Reason type here..."
                                    required
                                    variant="outlined"
                                    onChange={(e) => handleInputChange("reason", e.target.value)}
                                    value={formData.reason}
                                />
                                {reasonTouched && formErrors.reason && (
                                    <p className="msRedColor">{formErrors.reason}</p>
                                )}
                            </div>
                        }
                        agreeButtonLabel="Save"
                        handleSave={handleSubmit}
                        disableAgreeButton={Object.values(formData).some((value) =>
                        value.trim() === "") || !!Object.values(formErrors).find((error) => error)}
                    />
                </div>
            </div>
            <div>
                    <h2>
                        CHAT DATA
                    </h2>
            </div>
        </div>
      </div>
      <div>
        <h2>CHAT DATA</h2>
      </div>
    </div>
  );
};

export default ConversionPage;
