import http from "http";

const students = [
  { id: 1, name: "Saidamir", class: "Senior" },
  {
    id: 2,
    name: "Shaxzod",
    class: "Junior",
  },
  {
    id: 3,
    name: "Temur",
    class: "Middle",
  },
  { id: 4, name: "Ali", class: "Senior" },
];

let totalRequests = 0;

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/students") {
    console.log("[GET /students] handler start");

    setTimeout(() => {
      console.log("[GET /students] timeout callback");

      res.writeHead(200, {
        "Content-Type": "application/json",
      });

      res.end(JSON.stringify({ students }));
    }, 50);

    return;
  }

  if (req.method === "POST" && req.url === "/students") {
    let body = "";

    req.on("data", (chunk) => {
      body += chunk;
    });

    req.on("end", () => {
      setImmediate(() => {
        console.log("[POST /students] after parsing body (setImmediate)");
      });

      let newStudent;

      try {
        newStudent = JSON.parse(body);
      } catch (err) {
        res.writeHead(400, {
          "Content-Type": "application/json",
        });
        res.end(JSON.stringify({ error: "Invalid JSON" }));
        return;
      }

      newStudent.id = Date.now();
      students.push(newStudent);

      res.writeHead(201, {
        "Content-Type": "application/json",
      });

      res.end(JSON.stringify(students));
    });
    return;
  }

  if (req.url === "/students") {
    res.writeHead(405, {
      "Content-Type": "application/json",
    });
    res.end(JSON.stringify({ error: "Method Not Allowed" }));
    return;
  }

  if (req.method === "GET" && req.url === "/stats") {
    res.writeHead(200, {
      "Content-Type": "application/json",
    });

    res.end(
      JSON.stringify({
        totalRequests,
        studentsCount: students.length,
        lastRequestTime: new Date().toISOString(),
      })
    );
    return;
  }

  res.writeHead(404, {
    "Content-Type": "application/json",
  });

  res.end(JSON.stringify({ error: "Not Found" }));
});

server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
