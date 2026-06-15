import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Header from "@/components/Header";
import { trpc } from "@/lib/trpc";
import {
  Users,
  Package,
  ShoppingBag,
  BarChart3,
  MessageSquare,
  AlertCircle,
} from "lucide-react";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function AdminPanel() {
  const { user, loading, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [chatMessages, setChatMessages] = useState<
    Array<{ id: number; sender: string; message: string; timestamp: string }>
  >([]);
  const [newMessage, setNewMessage] = useState("");

  const { data: allOrders } = trpc.admin.getAllOrders.useQuery();
  const { data: allProducts } = trpc.admin.getAllProducts.useQuery();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="text-center">Loading...</div>
        </div>
      </div>
    );
  }

  // Check if user is admin
  if (!isAuthenticated || user?.role !== "admin") {
    return (
      <div className="min-h-screen bg-slate-50">
        <Header />
        <div className="max-w-7xl mx-auto px-4 py-16">
          <div className="text-center">
            <AlertCircle className="w-16 h-16 text-red-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-slate-900 mb-2">
              Akses Ditolak
            </h2>
            <p className="text-slate-600 mb-6">
              Anda tidak memiliki akses ke admin panel. Hanya admin yang dapat
              mengakses halaman ini.
            </p>
            <Button
              onClick={() => setLocation("/")}
              className="bg-orange-600 hover:bg-orange-700"
            >
              Kembali ke Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const handleSendMessage = () => {
    if (!newMessage.trim()) return;

    const message = {
      id: chatMessages.length + 1,
      sender: "admin",
      message: newMessage,
      timestamp: new Date().toLocaleTimeString("id-ID"),
    };

    setChatMessages([...chatMessages, message]);
    setNewMessage("");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Admin Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            Admin Panel
          </h1>
          <p className="text-slate-600">
            Kelola platform CWS Mantap dan berikan dukungan pelanggan
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Total Users</p>
                <p className="text-3xl font-bold text-slate-900">1,234</p>
              </div>
              <Users className="w-12 h-12 text-blue-600 opacity-20" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Total Produk</p>
                <p className="text-3xl font-bold text-slate-900">
                  {allProducts?.length || 0}
                </p>
              </div>
              <Package className="w-12 h-12 text-orange-600 opacity-20" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Total Order</p>
                <p className="text-3xl font-bold text-slate-900">
                  {allOrders?.length || 0}
                </p>
              </div>
              <ShoppingBag className="w-12 h-12 text-green-600 opacity-20" />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-slate-600 text-sm">Total Revenue</p>
                <p className="text-3xl font-bold text-slate-900">Rp 5.2M</p>
              </div>
              <BarChart3 className="w-12 h-12 text-purple-600 opacity-20" />
            </div>
          </Card>
        </div>

        {/* Admin Tabs */}
        <Tabs defaultValue="users" className="w-full">
          <TabsList className="grid w-full max-w-2xl grid-cols-4">
            <TabsTrigger value="users" className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              Users
            </TabsTrigger>
            <TabsTrigger value="products" className="flex items-center gap-2">
              <Package className="w-4 h-4" />
              Produk
            </TabsTrigger>
            <TabsTrigger value="orders" className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" />
              Order
            </TabsTrigger>
            <TabsTrigger value="support" className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              Support
            </TabsTrigger>
          </TabsList>

          {/* Users Tab */}
          <TabsContent value="users" className="space-y-6 mt-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                Manajemen User
              </h3>
              <div className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Cari user..."
                    className="flex-1"
                  />
                  <Button className="bg-orange-600 hover:bg-orange-700">
                    Cari
                  </Button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead className="bg-slate-100">
                      <tr>
                        <th className="px-4 py-2 text-left">ID</th>
                        <th className="px-4 py-2 text-left">Nama</th>
                        <th className="px-4 py-2 text-left">Email</th>
                        <th className="px-4 py-2 text-left">Role</th>
                        <th className="px-4 py-2 text-left">Aksi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[1, 2, 3, 4, 5].map((i) => (
                        <tr key={i} className="border-b border-slate-200">
                          <td className="px-4 py-3">{i}</td>
                          <td className="px-4 py-3">User {i}</td>
                          <td className="px-4 py-3">user{i}@email.com</td>
                          <td className="px-4 py-3">
                            <span className="px-2 py-1 rounded bg-blue-100 text-blue-800 text-xs">
                              {i % 2 === 0 ? "Seller" : "Buyer"}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <Button
                              variant="ghost"
                              size="sm"
                              className="text-orange-600 hover:bg-orange-50"
                            >
                              Edit
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Products Tab */}
          <TabsContent value="products" className="space-y-6 mt-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                Manajemen Produk
              </h3>
              <div className="space-y-4">
                <div className="flex gap-2">
                  <Input
                    placeholder="Cari produk..."
                    className="flex-1"
                  />
                  <Button className="bg-orange-600 hover:bg-orange-700">
                    Cari
                  </Button>
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  {[1, 2, 3, 4, 5, 6].map((i) => (
                    <Card key={i} className="p-4">
                      <div className="w-full h-32 bg-slate-200 rounded mb-3"></div>
                      <h4 className="font-semibold text-slate-900 mb-1">
                        Produk {i}
                      </h4>
                      <p className="text-sm text-slate-600 mb-3">
                        Rp {(100000 * i).toLocaleString()}
                      </p>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full"
                      >
                        Edit
                      </Button>
                    </Card>
                  ))}
                </div>
              </div>
            </Card>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders" className="space-y-6 mt-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                Manajemen Order
              </h3>
              <div className="space-y-3">
                {allOrders && allOrders.length > 0 ? (
                  allOrders.slice(0, 10).map((order) => (
                    <div
                      key={order.id}
                      className="flex items-center justify-between p-4 bg-slate-50 rounded-lg"
                    >
                      <div>
                        <p className="font-semibold text-slate-900">
                          Order #{order.id}
                        </p>
                        <p className="text-sm text-slate-600">
                          Rp {Math.round(Number(order.totalAmount)).toLocaleString()}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-medium ${
                            order.status === "delivered"
                              ? "bg-green-100 text-green-800"
                              : order.status === "shipped"
                                ? "bg-blue-100 text-blue-800"
                                : order.status === "processing"
                                  ? "bg-yellow-100 text-yellow-800"
                                  : "bg-slate-100 text-slate-800"
                          }`}
                        >
                          {order.status === "delivered"
                            ? "Terkirim"
                            : order.status === "shipped"
                              ? "Dikirim"
                              : order.status === "processing"
                                ? "Diproses"
                                : "Pending"}
                        </span>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-orange-600 border-orange-600 hover:bg-orange-50"
                        >
                          Detail
                        </Button>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-slate-600 py-8">
                    Belum ada pesanan
                  </p>
                )}
              </div>
            </Card>
          </TabsContent>

          {/* Support Tab */}
          <TabsContent value="support" className="space-y-6 mt-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">
                Customer Service Chat
              </h3>

              {/* Chat Box */}
              <div className="border border-slate-200 rounded-lg p-4 mb-4 h-96 overflow-y-auto bg-slate-50">
                {chatMessages.length === 0 ? (
                  <div className="text-center text-slate-500 py-8">
                    <MessageSquare className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>Belum ada pesan. Mulai percakapan dengan customer.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {chatMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex ${
                          msg.sender === "admin"
                            ? "justify-end"
                            : "justify-start"
                        }`}
                      >
                        <div
                          className={`max-w-xs px-4 py-2 rounded-lg ${
                            msg.sender === "admin"
                              ? "bg-orange-600 text-white"
                              : "bg-white text-slate-900 border border-slate-200"
                          }`}
                        >
                          <p className="text-sm">{msg.message}</p>
                          <p
                            className={`text-xs mt-1 ${
                              msg.sender === "admin"
                                ? "text-orange-100"
                                : "text-slate-500"
                            }`}
                          >
                            {msg.timestamp}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Message Input */}
              <div className="flex gap-2">
                <Textarea
                  placeholder="Tulis pesan dukungan pelanggan..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  className="flex-1 min-h-12"
                  onKeyPress={(e) => {
                    if (e.key === "Enter" && e.ctrlKey) {
                      handleSendMessage();
                    }
                  }}
                />
                <Button
                  onClick={handleSendMessage}
                  className="bg-orange-600 hover:bg-orange-700 h-12"
                >
                  Kirim
                </Button>
              </div>
              <p className="text-xs text-slate-500 mt-2">
                Tekan Ctrl+Enter untuk mengirim
              </p>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
