(() => {
  "use strict";


  const connToken = "90935234|-31949242475567677|90958415";
  const dbName = "SCHOOL-DB";
  const relName = "STUDENT-TABLE";

  const apiBaseUrl = "http://api.login2explore.com:5577";
  const jpdbImlPartUrl = "/api/iml";
  const jpdbIrlPartUrl = "/api/irl";

  let recNo = "";

  function tryParseJson(value) {
    if (typeof value !== "string") return value;
    try {
      return JSON.parse(value);
    } catch {
      return value;
    }
  }

  function normalizeJpdbResponse(resp) {
   
    const parsed = tryParseJson(resp);
    if (!parsed || typeof parsed !== "object") return parsed;

    if ("data" in parsed) parsed.data = tryParseJson(parsed.data);
    if (parsed.data && typeof parsed.data === "object" && "record" in parsed.data) {
      parsed.data.record = tryParseJson(parsed.data.record);
    }
    return parsed;
  }

  function executeJpdb(reqStr, apiPartUrl) {
    // Support both common patterns safely.

    if (typeof executeCommand === "function") {
      // Some versions: executeCommand(reqStr, apiPartUrl)
      if (executeCommand.length <= 2) {
        if (typeof setBaseUrl === "function") setBaseUrl(apiBaseUrl);
        return normalizeJpdbResponse(executeCommand(reqStr, apiPartUrl));
      }
      // Some versions: executeCommand(reqStr, baseUrl, apiPartUrl)
      return normalizeJpdbResponse(executeCommand(reqStr, apiBaseUrl, apiPartUrl));
    }

    // Backward compatible: executeCommandAtGivenBaseUrl(reqStr, baseUrl, apiPartUrl)
    if (typeof executeCommandAtGivenBaseUrl === "function") {
      return normalizeJpdbResponse(executeCommandAtGivenBaseUrl(reqStr, apiBaseUrl, apiPartUrl));
    }

    throw new Error("JPDB commons not loaded. Check jpdb-commons.js script tag.");
  }

  
  

  $(document).ready(function () {
    resetForm();

    // Prevent duplicate bindings if script is loaded again accidentally
    $("#btnSave").off("click").on("click", saveData);
    $("#btnUpdate").off("click").on("click", updateData);
    $("#btnSearch").off("click").on("click", searchStudent);
    $("#btnReset").off("click").on("click", resetForm);
  });



  function resetForm() {
    $("#studentForm")[0].reset();
    recNo = "";
    $("#rollNo").focus();
  }



  function validateData() {
    const jsonObj = {
      "Roll-No": $("#rollNo").val(),
      "Full-Name": $("#fullName").val(),
      Class: $("#stuClass").val(),
      "Birth-Date": $("#birthDate").val(),
      Address: $("#address").val(),
      "Enrollment-Date": $("#enrollDate").val(),
    };

    for (const key in jsonObj) {
      if (jsonObj[key] === "") {
        alert(key + " Required");
        return "";
      }
    }

    return JSON.stringify(jsonObj);
  }

  

  function saveData() {
    const jsonStr = validateData();
    if (jsonStr === "") return;

    const putReqStr = createPUTRequest(connToken, jsonStr, dbName, relName);

    jQuery.ajaxSetup({ async: false });
    const resultObj = executeJpdb(putReqStr, jpdbImlPartUrl);
    jQuery.ajaxSetup({ async: true });

    console.log(resultObj);
    alert("Data Saved");
    resetForm();
  }


  function searchStudent() {
    const rollNo = $("#searchRollNo").val();
    if (rollNo === "") {
      alert("Enter Roll No");
      return;
    }

    const jsonObj = { "Roll-No": rollNo };

    const getReqStr = createGET_BY_KEYRequest(connToken, dbName, relName, JSON.stringify(jsonObj));

    jQuery.ajaxSetup({ async: false });
    const resultObj = executeJpdb(getReqStr, jpdbIrlPartUrl);
    jQuery.ajaxSetup({ async: true });

    console.log(resultObj);

    if (resultObj.status !== 200) {
      alert("Record Not Found");
      return;
    }

    const payload = resultObj.data;
    const data = payload && typeof payload === "object" && "record" in payload ? payload.record : payload;
    if (!data || typeof data !== "object") {
      alert("Record not found (invalid response from database).");
      return;
    }

    recNo = payload && typeof payload === "object" ? payload.rec_no : "";
    if (recNo === "" || recNo === undefined || recNo === null) {
      alert("Record loaded, but rec_no not found (Update may not work).");
      recNo = "";
    }

    $("#rollNo").val(data["Roll-No"]);
    $("#fullName").val(data["Full-Name"]);
    $("#stuClass").val(data["Class"]);
    $("#birthDate").val(data["Birth-Date"]);
    $("#address").val(data["Address"]);
    $("#enrollDate").val(data["Enrollment-Date"]);

    // If search is opened in a Bootstrap modal (index.html), close it after loading.
    const modalEl = document.getElementById("updateSearchModal");
    if (modalEl && typeof bootstrap !== "undefined" && bootstrap.Modal) {
      const modal = bootstrap.Modal.getInstance(modalEl) || bootstrap.Modal.getOrCreateInstance(modalEl);
      modal.hide();
    }

    alert("Record Loaded");
  }

  

  function updateData() {
    if (recNo === "") {
      alert("Search Record First");
      return;
    }

    const jsonStr = validateData();
    if (jsonStr === "") return;

    const updateReqStr = createUPDATERecordRequest(connToken, jsonStr, dbName, relName, recNo);

    jQuery.ajaxSetup({ async: false });
    const resultObj = executeJpdb(updateReqStr, jpdbImlPartUrl);
    jQuery.ajaxSetup({ async: true });

    console.log(resultObj);
    alert("Record Updated");
    resetForm();
  }
})();
