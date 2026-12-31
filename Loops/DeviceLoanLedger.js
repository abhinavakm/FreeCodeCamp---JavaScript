const equipmentLedger = {
  "1": { type: "PC", status: "CheckedOut", borrower: { name: "John Smith", email: "john@acme.org" }, dueDate: "11/30/2025" },
  "2": { type: "Laptop", status: "CheckedIn", borrower: { name: "", email: "" }, dueDate: "" },
  "3": { type: "Laptop", status: "CheckedOut", borrower: { name: "Jane Doe", email: "jane@acme.org" }, dueDate: "10/31/2025" },
  "4": { type: "iPad", status: "CheckedIn", borrower: { name: "", email: "" }, dueDate: "" }
};

/* Assign an available device to an employee. */
function checkoutDevice(ledger, assetTag, borrower){
  const updatedLedger = loadLedger(serializeLedger(ledger));//This creates a deep copy using JSON serialization.
  let message;
  if(!updatedLedger[assetTag]){
    message = `Asset ${assetTag} not found.`;
  }
  else if(updatedLedger[assetTag].status === "CheckedOut"){
    message = `Asset ${assetTag} is already checked out.`;
  }
  else{
    updatedLedger[assetTag].borrower = {
      name: borrower.name,
      email: borrower.email
    };
     updatedLedger[assetTag].status = "CheckedOut";

    message = `Asset ${assetTag} checked out to ${borrower.name}.`;
  }
  return {
    ledger: updatedLedger,
    message: message
  };
}

/* Return a device and clear the employee's information.*/
function checkinDevice(ledger, assetTag){
  const updatedLedger = loadLedger(serializeLedger(ledger));

  let message;

  if (!updatedLedger[assetTag]) {
    message = `Asset ${assetTag} not found.`;
  } 
  else {
    updatedLedger[assetTag].status = "CheckedIn";

    updatedLedger[assetTag].borrower = {
      name: "",
      email: ""
    };

    updatedLedger[assetTag].dueDate = "";

    message = `Asset ${assetTag} checked in.`;
  }

  return {
    ledger: updatedLedger,
    message: message
  };
}

/*
Purpose: Return devices that:
- Have CheckedOut status.
- Have a due date earlier than today's date.
- Are sorted by due date in ascending order (oldest first).
*/
function listOverdueDevices(ledger, today){
  const todayFormatted = reformatDate(today);
  const overdueDevices = [];

  for (const assetTag in ledger) {
    const device = ledger[assetTag];

    if (
      device.status === "CheckedOut" &&
      device.dueDate !== "" &&
      reformatDate(device.dueDate) < todayFormatted
    ) {
      overdueDevices.push(device);
    }
  }

  overdueDevices.sort((a, b) => {
    return reformatDate(a.dueDate) - reformatDate(b.dueDate);
  });

  return overdueDevices;
}

function serializeLedger(ledger){
  return JSON.stringify(ledger);
}

function loadLedger(str){
  return JSON.parse(str);
}

function reformatDate(date) {
  const datePartsArray = date.split("/");

  let month = datePartsArray[0];
  let day = datePartsArray[1];
  const year = datePartsArray[2];

  month = month.padStart(2, "0");
  day = day.padStart(2, "0");

  return Number(year + month + day);
}
