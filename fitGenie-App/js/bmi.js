const API_BASE = "http://10.253.32.218:9090/api";

function calculateBMI() {

    const height = document.getElementById("height").value / 100;
    const weight = document.getElementById("weightBmi").value;

    if (!height || !weight) {
        alert("Enter height and weight");
        return;
    }

    const bmi = (weight / (height * height)).toFixed(2);

    let status = "";
    let advice = "";

    if (bmi < 18.5) {
        status = "Underweight";
        advice = "Focus on strength training and healthy calorie intake.";
    } else if (bmi < 25) {
        status = "Normal";
        advice = "Great! Maintain with balanced diet and workouts.";
    } else if (bmi < 30) {
        status = "Overweight";
        advice = "Cardio and calorie deficit workouts recommended.";
    } else {
        status = "Obese";
        advice = "Consult professional and start light workouts.";
    }

    document.getElementById("bmiResult").innerText =
        `Your BMI: ${bmi} (${status})`;

    document.getElementById("bmiAdvice").innerText = advice;
}

document.getElementById("saveBmiBtn").addEventListener("click", async () => {

    const height = parseFloat(document.getElementById("height").value);
    const weight = parseFloat(document.getElementById("weightBmi").value);

    const bmi = (weight / ((height / 100) ** 2)).toFixed(2);

    try {
        const res = await fetch(`${API_BASE}/bmi/save`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                height,
                weight,
                bmiValue: bmi,
                createdAt: new Date().toISOString()
            })
        });

        if (res.ok) {
            alert("BMI Saved Successfully ✅");
        } else {
            alert("Save Failed ❌");
        }

    } catch (err) {
        console.error(err);
        alert("Backend not reachable");
    }
});