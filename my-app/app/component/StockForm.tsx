import StockForm from "../auth/stock/page";


const page = () => {
  return (
    <div className="max-w-screen-md mx-auto mt-5">
      <div className="flex items-center justify-centen gap-1 mb-5">
        <StockForm />
      </div>
    </div>
  );
};

export default page;
