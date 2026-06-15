import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useLocation } from "wouter";
import { trpc } from "@/lib/trpc";
import { useState } from "react";
import { toast } from "sonner";
import Header from "@/components/Header";

export default function SellerRegistration() {
  const { user, isAuthenticated } = useAuth();
  const [, setLocation] = useLocation();
  const [formData, setFormData] = useState({
    shopName: "",
    shopDescription: "",
    address: "",
    phone: "",
    bankAccountName: "",
    bankAccountNumber: "",
    bankName: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  const createSellerMutation = trpc.sellers.create.useMutation();

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center px-4">
          <Card className="w-full max-w-md p-8">
            <h1 className="text-2xl font-bold mb-4">Daftar Sebagai Seller</h1>
            <p className="text-slate-600 mb-6">
              Anda harus login terlebih dahulu untuk mendaftar sebagai seller.
            </p>
            <Button
              onClick={() => setLocation("/login")}
              className="w-full bg-orange-500 hover:bg-orange-600"
            >
              Masuk Sekarang
            </Button>
          </Card>
        </div>
      </div>
    );
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await createSellerMutation.mutateAsync({
        shopName: formData.shopName,
        shopDescription: formData.shopDescription,
        address: formData.address,
        phone: formData.phone,
        bankAccountName: formData.bankAccountName,
        bankAccountNumber: formData.bankAccountNumber,
        bankName: formData.bankName,
      });

      toast.success("Pendaftaran seller berhasil! Menunggu persetujuan admin...");
      setLocation("/dashboard");
    } catch (error) {
      toast.error("Gagal mendaftar sebagai seller");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      <div className="flex-1 max-w-2xl mx-auto w-full px-4 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 mb-2">
            Daftar Sebagai Seller
          </h1>
          <p className="text-slate-600">
            Mulai berjualan produk Anda di CWS Mantap. Isi informasi toko Anda
            di bawah ini.
          </p>
        </div>

        <Card className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Shop Information */}
            <div>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">
                Informasi Toko
              </h2>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="shopName" className="text-slate-700">
                    Nama Toko *
                  </Label>
                  <Input
                    id="shopName"
                    name="shopName"
                    value={formData.shopName}
                    onChange={handleChange}
                    placeholder="Contoh: Toko Elektronik Jaya"
                    required
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="shopDescription" className="text-slate-700">
                    Deskripsi Toko
                  </Label>
                  <Textarea
                    id="shopDescription"
                    name="shopDescription"
                    value={formData.shopDescription}
                    onChange={handleChange}
                    placeholder="Jelaskan tentang toko Anda..."
                    rows={4}
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="address" className="text-slate-700">
                    Alamat Toko *
                  </Label>
                  <Textarea
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Jalan, Kota, Provinsi"
                    rows={3}
                    required
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="phone" className="text-slate-700">
                    Nomor Telepon *
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="08123456789"
                    required
                    className="mt-1"
                  />
                </div>
              </div>
            </div>

            {/* Bank Information */}
            <div>
              <h2 className="text-xl font-semibold text-slate-900 mb-4">
                Informasi Rekening Bank
              </h2>
              <p className="text-sm text-slate-600 mb-4">
                Gunakan untuk menerima pembayaran dari penjualan Anda
              </p>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="bankName" className="text-slate-700">
                    Nama Bank *
                  </Label>
                  <Input
                    id="bankName"
                    name="bankName"
                    value={formData.bankName}
                    onChange={handleChange}
                    placeholder="Contoh: BCA, Mandiri, BNI"
                    required
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="bankAccountNumber" className="text-slate-700">
                    Nomor Rekening *
                  </Label>
                  <Input
                    id="bankAccountNumber"
                    name="bankAccountNumber"
                    value={formData.bankAccountNumber}
                    onChange={handleChange}
                    placeholder="1234567890"
                    required
                    className="mt-1"
                  />
                </div>

                <div>
                  <Label htmlFor="bankAccountName" className="text-slate-700">
                    Nama Pemilik Rekening *
                  </Label>
                  <Input
                    id="bankAccountName"
                    name="bankAccountName"
                    value={formData.bankAccountName}
                    onChange={handleChange}
                    placeholder="Nama sesuai rekening bank"
                    required
                    className="mt-1"
                  />
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-2"
              >
                {isLoading ? "Mendaftar..." : "Daftar Sebagai Seller"}
              </Button>
              <p className="text-xs text-slate-600 mt-4 text-center">
                Dengan mendaftar, Anda menyetujui syarat dan ketentuan CWS Mantap
              </p>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
}
