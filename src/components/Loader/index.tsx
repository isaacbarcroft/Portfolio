const Loader = () => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      height: "100svh",
      backgroundColor: "#0a0a0a",
    }}
  >
    <div
      style={{
        width: 24,
        height: 24,
        border: "2px solid #222",
        borderTopColor: "#0bd2d3",
        borderRadius: "50%",
        animation: "spin 0.8s linear infinite",
      }}
    />
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
  </div>
);

export default Loader;
