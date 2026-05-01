const http = require("http");
const PORT = process.env.PORT || 3000;

// Assignment: Test friends2.json and other-friends.json
const friends = require("./data/friends.json");

const server = http.createServer((request, response) => {
    response.statusCode = 200;
    response.setHeader("Content-Type", "text/html");

    // Start HTML
    response.write(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="utf-8">
            <meta name="viewport" content="width=device-width, initial-scale=1">
            <meta name="description" content="Home Page">
            <meta name="author" content="Carlos Arias">
            <title>Node App 01</title>

            <!-- Bootstrap CSS -->
            <link 
                href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" 
                rel="stylesheet">
        </head>

        <body>
            <div class="container text-center mt-4">
                <h1>Another Example of Node</h1>
                <br>
    `);

    // Current Date
    const currentDate = new Date();
    response.write(`<p>Current time is: ${currentDate}</p>`);

    // Start Table
    response.write(`
        <table class="table table-bordered table-hover mt-3">
            <thead class="table-dark">
                <tr>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Phone</th>
                </tr>
            </thead>
            <tbody>
    `);

    // Table Data
    for (let key in friends) {
        for (let f in friends[key]) {
            response.write(`
                <tr>
                    <td>${friends[key][f].firstName}</td>
                    <td>${friends[key][f].lastName}</td>
                    <td>${friends[key][f].phone}</td>
                </tr>
            `);
        }
    }

    // End Table + HTML
    response.write(`
            </tbody>
        </table>
        </div>
        </body>
        </html>
    `);

    response.end();
});

server.listen(PORT, () => {
    console.log(`Server running at port ${PORT}`);
});
