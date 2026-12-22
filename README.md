# Restaurant Bill and Tip Calculator

A restaurant order management application built with JavaScript. It allows users to create an order, select dishes from a menu, manage quantities, calculate subtotals, and determine the final amount including a tip.

The application uses JSON Server to simulate a REST API and provide menu data through asynchronous HTTP requests.

## Live Demo

[View the project](https://absantamariav.github.io/bill-tip-calculator/)

## Features

* **Order Management:** Create a restaurant order by specifying the table number and time.
* **Dynamic Menu Rendering:** Retrieve and display menu items from a simulated database.
* **Order Customization:** Add dishes to an order, update quantities, and remove items dynamically.
* **Automatic Calculations:** Calculate individual item subtotals and the overall consumption amount.
* **Tip Calculator:** Choose between different tip percentages (10%, 25%, and 50%) and automatically calculate the final amount to pay.
* **Dynamic User Interface:** Update the interface in real time using JavaScript DOM manipulation.

## API Simulation

The project uses JSON Server to simulate a database through the db.json file.

Menu items are retrieved asynchronously using the Fetch API:

```js
const url = "http://localhost:3000/platillos";
const respuesta = await fetch(url);
const platillos = await respuesta.json();
```

The application only retrieves menu data to populate the interface. Order management and calculations are handled on the client side.

## Technologies

* HTML5
* CSS3
* JavaScript (ES6+)
* Bootstrap 5
* JSON Server

## 📸 Screenshots

### Main Interface
![Main Interface](./assets/screenshots/main-interface.jpg)

### New Order
![New Order](./assets/screenshots/new-order.jpg)

### Api Results
![Api Results](./assets/screenshots/api-results.jpg)

### Bill Tip Summary
![Bill Tip Summary](./assets/screenshots/bill-tip-summary.jpg)

## Run Locally

Clone the repository:

```bash
git clone https://github.com/absantamariav/bill-tip-calculator.git
```

You need to install "Node.js" to start a JSON Server and simulate a database.
 
Start the JSON Server.

```bash
npx json-server --watch db.json --port 3000
```

Note: JSON Server must be running for the application to retrieve the menu data correctly.

Open the project folder and run `index.html` using a local development server such as **Live Server** in Visual Studio Code.

## Author

**Anderson Santamaria**

* GitHub: [@absantamariav](https://github.com/absantamariav)