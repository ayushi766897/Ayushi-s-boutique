const Skeleton = ({ type = 'product' }) => {
  if (type === 'product') {
    return (
      <div className="card overflow-hidden h-full flex flex-col">
        <div className="relative overflow-hidden h-64 bg-gray-200 rounded-lg skeleton"></div>
        <div className="p-4 flex-grow flex flex-col">
          <div className="h-5 bg-gray-200 rounded skeleton mb-2"></div>
          <div className="h-5 bg-gray-200 rounded skeleton w-3/4 mb-4"></div>
          
          <div className="flex items-center mb-3">
            <div className="flex space-x-1">
              <div className="h-4 w-4 bg-gray-200 rounded-full skeleton"></div>
              <div className="h-4 w-4 bg-gray-200 rounded-full skeleton"></div>
              <div className="h-4 w-4 bg-gray-200 rounded-full skeleton"></div>
              <div className="h-4 w-4 bg-gray-200 rounded-full skeleton"></div>
              <div className="h-4 w-4 bg-gray-200 rounded-full skeleton"></div>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-auto pt-2">
            <div className="h-6 bg-gray-200 rounded skeleton w-1/3"></div>
          </div>

          <div className="mt-4 h-10 bg-gray-200 rounded-lg skeleton"></div>
        </div>
      </div>
    );
  }

  if (type === 'category') {
    return (
      <div className="card overflow-hidden text-center">
        <div className="h-32 bg-gray-200 rounded-lg skeleton mb-4"></div>
        <div className="h-5 bg-gray-200 rounded skeleton w-3/4 mx-auto mb-2"></div>
        <div className="h-4 bg-gray-200 rounded skeleton w-1/2 mx-auto"></div>
      </div>
    );
  }

  if (type === 'text') {
    return (
      <div className="space-y-2">
        <div className="h-4 bg-gray-200 rounded skeleton"></div>
        <div className="h-4 bg-gray-200 rounded skeleton w-5/6"></div>
        <div className="h-4 bg-gray-200 rounded skeleton w-4/6"></div>
      </div>
    );
  }

  return (
    <div className="h-4 bg-gray-200 rounded skeleton"></div>
  );
};

export default Skeleton;