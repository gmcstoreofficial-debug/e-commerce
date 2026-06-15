import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { trpc } from "@/lib/trpc";
import Header from "@/components/Header";
import { DollarSign, ArrowUp, History } from "lucide-react";
import { useState } from "react";

export default function SellerWithdrawal() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [withdrawAmount, setWithdrawAmount] = useState("");

  if (!isAuthenticated || user?.role !== "seller") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
        <DollarSign className="w-16 h-16 text-slate-300 mb-4" />
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Akses Ditolak</h2>
        <p className="text-slate-600 mb-8">Hanya seller yang dapat mengakses halaman ini</p>
        <Button
          onClick={() => setLocation("/")}
          className="bg-orange-600 hover:bg-orange-700 text-white"
        >
          Kembali ke Beranda
        </Button>
      </div>
    );
  }

  const handleWithdraw = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // TODO: Implement withdrawal request
      console.log("Withdrawal amount:", withdrawAmount);
      setWithdrawAmount("");
    } catch (error) {
      console.error("Error requesting withdrawal:", error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />
      <div className="border-b border-slate-200 bg-white sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-slate-900">Penarikan Dana</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Balance Summary */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6 bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
            <p className="text-slate-600 text-sm mb-2">Saldo Tersedia</p>
            <p className="text-3xl font-bold text-orange-600">Rp 5.250.000</p>
            <p className="text-xs text-slate-600 mt-2">Siap untuk ditarik</p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <p className="text-slate-600 text-sm mb-2">Dalam Proses</p>
            <p className="text-3xl font-bold text-blue-600">Rp 1.000.000</p>
            <p className="text-xs text-slate-600 mt-2">Menunggu verifikasi</p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <p className="text-slate-600 text-sm mb-2">Total Terima</p>
            <p className="text-3xl font-bold text-green-600">Rp 12.500.000</p>
            <p className="text-xs text-slate-600 mt-2">Sepanjang masa</p>
          </Card>
        </div>

        {/* Withdrawal Form */}
        <Card className="p-6 mb-8">
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <ArrowUp className="w-5 h-5 text-orange-600" />
            Ajukan Penarikan Dana
          </h2>

          <form onSubmit={handleWithdraw} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">
                Jumlah Penarikan (Rp)
              </label>
              <Input
                type="number"
                value={withdrawAmount}
                onChange={(e) => setWithdrawAmount(e.target.value)}
                placeholder="Contoh: 1000000"
                min="100000"
                max="5250000"
                required
              />
              <p className="text-xs text-slate-600 mt-1">Minimum: Rp 100.000</p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-900">
                <strong>Informasi Rekening:</strong>
              </p>
              <p className="text-sm text-blue-800 mt-2">
                Bank: BCA<br />
                Nomor Rekening: 1234567890<br />
                Atas Nama: PT CWS Mantap
              </p>
            </div>

            <Button
              type="submit"
              className="w-full bg-orange-600 hover:bg-orange-700 text-white"
            >
              Ajukan Penarikan
            </Button>
          </form>
        </Card>

        {/* Withdrawal History */}
        <Card className="p-6">
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
            <History className="w-5 h-5" />
            Riwayat Penarikan
          </h2>

          <div className="space-y-3">
            {[
              {
                id: 1,
                amount: 2000000,
                date: "2026-06-10",
                status: "completed",
              },
              {
                id: 2,
                amount: 1500000,
                date: "2026-05-28",
                status: "completed",
              },
              {
                id: 3,
                amount: 1000000,
                date: "2026-05-15",
                status: "pending",
              },
            ].map((withdrawal) => (
              <div
                key={withdrawal.id}
                className="flex items-center justify-between p-4 border border-slate-200 rounded-lg hover:bg-slate-50"
              >
                <div>
                  <p className="font-semibold text-slate-900">
                    Rp {Number(withdrawal.amount).toLocaleString("id-ID")}
                  </p>
                  <p className="text-sm text-slate-600">
                    {new Date(withdrawal.date).toLocaleDateString("id-ID")}
                  </p>
                </div>
                <span className={`text-xs font-semibold px-3 py-1 rounded ${
                  withdrawal.status === "completed"
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}>
                  {withdrawal.status === "completed" ? "Selesai" : "Menunggu"}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
