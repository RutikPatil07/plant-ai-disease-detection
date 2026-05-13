const express = require("express");
const cors = require("cors");
const multer = require("multer");

const app = express();

app.use(cors());

const upload = multer({
  dest: "uploads/",
});

app.post(
  "/detect",
  upload.single("file"),
  (req, res) => {

    if (!req.file) {

      return res.status(400).json({
        error: "No file uploaded",
      });

    }

    res.json({
      disease: "Apple Scab",
      confidence: 0.96,
      advice:
        "Use fungicide and remove infected leaves.",
    });
  }
);

app.listen(4000, () => {

  console.log(
    "Detection API running on port 4000"
  );

});