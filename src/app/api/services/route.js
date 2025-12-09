export async function GET() {
  const services = [
    { id: 1, name: "Engine Repair" },
    { id: 2, name: "Brake Service" },
    { id: 3, name: "Oil Change" },
    { id: 4, name: "Wheel Alignment" },
  ];
  return Response.json(services);
}
