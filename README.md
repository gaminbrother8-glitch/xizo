# xizo
This cumpanay only spacial ride and pick up work only trust user and cumpanay agent only trust user work
Top Bar: Xizo Logo + Admin Name | Logout
Sidebar: Dashboard | Live Rides | Captains | Users | Fare Settings | Support
Main Area: Cards + Tables
Colors: Black #121212 background, Xizo Yellow #FFD600 highlightsexport default function AdminDashboard() {
  const stats = [
    {title: "Total Rides Today", value: "1,248", change: "+12%"},
    {title: "Online Captains", value: "342", change: "+5%"},
    {title: "Revenue Today", value: "₹1.8L", change: "+18%"},
    {title: "Avg Wait Time", value: "2.3 min", change: "-8%"},
  ]

  return (
    <div className="flex min-h-screen bg-[#121212] text-white">
      
      {/* Sidebar */}
      <aside className="w-64 bg-black p-5">
        <h1 className="text-3xl font-bold text-[#FFD600] mb-10">Xizo</h1>
        <nav className="space-y-4">
          <a className="block text-[#FFD600]">Dashboard</a>
          <a className="block hover:text-[#FFD600]">Live Rides</a>
          <a className="block hover:text-[#FFD600]">Captains</a>
          <a className="block hover:text-[#FFD600]">Users</a>
          <a className="block hover:text-[#FFD600]">Fare Settings</a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <h2 className="text-2xl font-bold mb-6">Dashboard</h2>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-4 gap-6 mb-8">
          {stats.map(s => (
            <div key={s.title} className="bg-[#1E1E1E] p-6 rounded-xl">
              <p className="text-gray-400 text-sm">{s.title}</p>
              <p className="text-3xl font-bold mt-2">{s.value}</p>
              <p className="text-green-400 text-sm mt-1">{s.change}</p>
            </div>
          ))}
        </div>

        {/* Live Rides Table */}
        <div className="bg-[#1E1E1E] rounded-xl p-6">
          <h3 className="text-xl font-bold mb-4">Live Rides</h3>
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-400 border-b border-gray-700">
                <th className="pb-3">Ride ID</th>
                <th className="pb-3">User</th>
                <th className="pb-3">Captain</th>
                <th className="pb-3">Status</th>
                <th className="pb-3">Fare</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-gray-800">
                <td className="py-4">#XZ9821</td>
                <td>Rahul</td>
                <td>Vikash - RJ01</td>
                <td><span className="bg-green-500 text-black px-3 py-1 rounded-full text-sm">Ongoing</span></td>
                <td>₹87</td>
              </tr>
              <tr>
                <td className="py-4">#XZ9820</td>
                <td>Pooja</td>
                <td>---</td>
                <td><span className="bg-yellow-500 text-black px-3 py-1 rounded-full text-sm">Searching</span></td>
                <td>₹54</td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  )
}
