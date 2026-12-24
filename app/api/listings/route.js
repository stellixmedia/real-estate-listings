export async function GET() {
  const listings = [
    { address: "12 Oak Street", price: 350000 }
  ];
  return Response.json(listings);
}
