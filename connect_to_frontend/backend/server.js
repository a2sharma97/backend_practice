import express from "express";
const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("server is ready");
});

app.get("/api/v1/jokes", (req, res) => {
  const jokes = [
    {
      id: 1,
      title: "this is first joke",
      content: "first joke",
    },
    {
      id: 2,
      title: "this is second joke",
      content: "second joke",
    },
    {
      id: 3,
      title: "this is third joke",
      content: "third joke",
    },
    {
      id: 4,
      title: "this is fourth joke",
      content: "fourth joke",
    },
    {
      id: 5,
      title: "this is fifth joke",
      content: "fifth joke",
    },
  ];
  res.send(jokes);
});

app.listen(PORT, () => console.log(`Server is running at port ${PORT}`));
