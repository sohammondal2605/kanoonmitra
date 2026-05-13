function NotificationPanel() {

  const notifications = [

    {
      title:
        "New connection request from Rahul Verma",
      time: "2 mins ago",
    },

    {
      title:
        "Advocate Priya accepted your request",
      time: "10 mins ago",
    },

    {
      title:
        "Payment pending for consultation",
      time: "30 mins ago",
    },

  ];

  return (

    <div className="absolute top-20 right-5 w-[350px] bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden z-50">

      {/* HEADER */}

      <div className="p-5 border-b border-slate-800">

        <h2 className="text-2xl font-bold">
          Notifications
        </h2>

      </div>

      {/* ITEMS */}

      <div className="max-h-[400px] overflow-y-auto">

        {notifications.map(
          (notification, index) => (

            <div
              key={index}
              className="p-5 border-b border-slate-800 hover:bg-slate-800 transition cursor-pointer"
            >

              <h3 className="font-semibold mb-2">
                {notification.title}
              </h3>

              <p className="text-slate-400 text-sm">
                {notification.time}
              </p>

            </div>

          )
        )}

      </div>

    </div>
  );
}

export default NotificationPanel;