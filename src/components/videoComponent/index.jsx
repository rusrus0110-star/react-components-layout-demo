import catVideo from "../../assets/cat.mp4";

function VideoComponent() {
  return (
    <video className="video-bg" autoPlay muted loop playsInline>
      <source src={catVideo} type="video/mp4" />
    </video>
  );
}

export default VideoComponent;
