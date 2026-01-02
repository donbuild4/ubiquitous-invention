body {
  font-family: Arial, sans-serif;
  background: #f0f2f5;
  padding: 30px;
}

.container {
  max-width: 700px;
  margin: auto;
  background: white;
  padding: 25px;
  border-radius: 10px;
  box-shadow: 0 0 20px rgba(0,0,0,0.1);
}

h1, h2 {
  text-align: center;
}

.dashboard {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
}

.card {
  flex: 1;
  margin: 5px;
  padding: 15px;
  background: #f7f9fc;
  border-radius: 8px;
  text-align: center;
  font-weight: bold;
}

.form-section input,
.form-section select,
.form-section button {
  width: 100%;
  margin: 8px 0;
  padding: 10px;
  font-size: 1rem;
}

button {
  cursor: pointer;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 5px;
}

button:hover {
  background-color: #0056b3;
}

.result {
  padding: 10px;
  border-radius: 5px;
  margin-top: 10px;
  text-align: center;
  font-weight: bold;
}

.result.success { background: #ddffdd; }
.result.fail { background: #ffdddd; }

table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 15px;
}

th, td {
  border: 1px solid #ccc;
  padding: 8px;
  text-align: center;
}