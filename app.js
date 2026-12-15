const express = require("express");
const app = express();
const bodyParser = require("body-parser");
app.use(bodyParser.urlencoded({ extended: true }));

app.listen(8080, function() {
    console.log("Server is started at port 8080");
});

app.get('/', function (req, res) {
    res.sendFile(__dirname + "/index.html");
});

app.post('/calculate-bmi', function (req, res) {
    const height = parseFloat(req.body.height);
    const weight = parseFloat(req.body.weight);

    if (!Number.isFinite(height) || !Number.isFinite(weight) || height <= 0 || height > 2.8 || weight <= 0 || weight > 151) {
        return res.send("Invalid input! Height must be between 0.51m and 2.79m, and weight must be between 35kg and 150kg.");
    }

    const bmi = weight / (height * height);
    const outputBmi = bmi.toFixed(2);

    if (bmi < 18.5) {
        res.send("<center> Your BMI is: </center>" + outputBmi + "<center> You're </center>" +  "<center><h4 style='color: #ff0000'> underweight </h4></center>" + "<center> please consider eat more food and I suggest you go to the therapy if there's eating disorder problems </center>")
    } else if (bmi >= 18.5 && bmi < 24.9) {
        res.send("<center> Your BMI is: </center>" + outputBmi + "<center> Your weight is </center>" +  "<center><h4 style='color: #62ff00;'> normal </h4></center>" + "<center> keep balancing your food diet and hygiene/sleep schedule </center>");
    } else if (bmi >= 25 && bmi < 29.9) {
        res.send("<center> Your BMI is: </center>" + outputBmi + "<center> Your weight is </center>" + "<center><h4 style='color: #f2ff00;'> slightly overweight </h4></center>" + "<center> it's okay if you're chubby, but if you want to lose weight to normal try to keep good diet and do exercises </center>");
    } else {
        res.send("<center> Your BMI is: </center>" + outputBmi + "<center> You're </center>" +  "<center><h4 style='color: #ff0000;'> obese </h4></center>" + "<center> please consider good diet and I suggest you to go to the therapy if there's eating disorder problems </center>");
    }
});
