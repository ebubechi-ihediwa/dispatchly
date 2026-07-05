import { Cloud, Cpu } from "lucide-react";

const aws = [
  "Amazon Location Service for routing, map matching, and delivery-zone geofencing",
  "Amazon Kinesis for real-time ingestion of live GPS telemetry streams from rider devices",
  "Amazon S3 for secure storage of delivery confirmation photos",
  "AWS Lambda for real-time fraud alerting the moment an anomaly is scored",
  "Amazon SageMaker for training and retraining route-optimization and fraud-detection models",
];

const nvidia = [
  "TensorRT to run real-time proof-of-delivery photo verification at low latency",
  "Jetson, planned for future in-vehicle edge devices that verify deliveries offline",
  "DeepStream, planned for future dash-cam analytics at fleet scale",
];

export default function Infrastructure() {
  return (
    <section className="py-24 px-6 max-w-7xl mx-auto relative">
      <div className="mb-16 max-w-3xl">
        <p className="dispatch-label mb-4">Infrastructure</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-black mb-4 text-white leading-tight tracking-tight">
          Built to move at fleet speed
        </h2>
        <p className="text-lg text-gray-400 leading-relaxed">
          Route optimization and fraud detection only matter if they run in
          real time. Our infrastructure is chosen for latency, not just scale.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <div className="dispatch-card p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-lg bg-accent/10 flex items-center justify-center">
              <Cloud className="w-5 h-5 text-accent" />
            </div>
            <div className="text-lg font-bold text-white">How We Use AWS</div>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed mb-6">
            AWS handles the real-time backbone of the platform: ingesting GPS
            streams as they arrive, computing routes and geofences, storing
            delivery photos securely, firing fraud alerts the instant an
            anomaly is scored, and training our models on growing pilot data.
          </p>
          <ul className="flex flex-col gap-3">
            {aws.map((item) => (
              <li key={item} className="text-sm text-gray-400 flex gap-2">
                <span className="text-accent mt-1">&bull;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="dispatch-card p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-11 h-11 rounded-lg bg-accent/10 flex items-center justify-center">
              <Cpu className="w-5 h-5 text-accent" />
            </div>
            <div className="text-lg font-bold text-white">How We Use NVIDIA</div>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed mb-6">
            NVIDIA technology accelerates the inference that has to happen
            before a rider can move to the next stop, and lays the groundwork
            for on-vehicle and dash-cam AI as the fleet footprint grows.
          </p>
          <ul className="flex flex-col gap-3">
            {nvidia.map((item) => (
              <li key={item} className="text-sm text-gray-400 flex gap-2">
                <span className="text-accent mt-1">&bull;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
