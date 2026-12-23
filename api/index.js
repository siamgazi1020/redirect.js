module.exports = (req, res) => {
  res.writeHead(302, { Location: "https://example.com" });
  res.end();
};
