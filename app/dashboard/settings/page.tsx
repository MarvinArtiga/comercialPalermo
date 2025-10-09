"use client"

import { DashboardLayout } from "@/components/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Save } from "lucide-react"

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    contact_phone: "",
    contact_email: "",
    schedule_weekday: "",
    schedule_saturday: "",
    schedule_sunday: "",
    address: "",
    about_text: "",
  })
  const [isSaving, setIsSaving] = useState(false)
  const [message, setMessage] = useState("")

  const supabase = createClient()

  useEffect(() => {
    fetchSettings()
  }, [])

  const fetchSettings = async () => {
    const { data } = await supabase.from("website_settings").select("*")

    if (data) {
      const settingsObj: any = {}
      data.forEach((item) => {
        settingsObj[item.key] = item.value
      })
      setSettings(settingsObj)
    }
  }

  const handleSave = async () => {
    setIsSaving(true)
    setMessage("")

    try {
      for (const [key, value] of Object.entries(settings)) {
        await supabase.from("website_settings").upsert({ key, value }, { onConflict: "key" })
      }
      setMessage("Configuración guardada exitosamente")
    } catch (error) {
      setMessage("Error al guardar la configuración")
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Configuración del Sitio</h1>
          <p className="text-muted-foreground mt-2">Administra la información de contacto y horarios</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Información de Contacto</CardTitle>
              <CardDescription>Datos de contacto mostrados en el sitio web</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="contact_phone">Teléfono</Label>
                <Input
                  id="contact_phone"
                  value={settings.contact_phone}
                  onChange={(e) => setSettings({ ...settings, contact_phone: e.target.value })}
                  placeholder="6042-6754"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="contact_email">Correo Electrónico</Label>
                <Input
                  id="contact_email"
                  type="email"
                  value={settings.contact_email}
                  onChange={(e) => setSettings({ ...settings, contact_email: e.target.value })}
                  placeholder="info@comercialpalermo.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="address">Dirección</Label>
                <Input
                  id="address"
                  value={settings.address}
                  onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                  placeholder="San José, Costa Rica"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Horarios de Atención</CardTitle>
              <CardDescription>Horarios mostrados en el footer del sitio</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="schedule_weekday">Lunes a Viernes</Label>
                <Input
                  id="schedule_weekday"
                  value={settings.schedule_weekday}
                  onChange={(e) => setSettings({ ...settings, schedule_weekday: e.target.value })}
                  placeholder="Lun - Vie: 8:00 AM - 6:00 PM"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="schedule_saturday">Sábado</Label>
                <Input
                  id="schedule_saturday"
                  value={settings.schedule_saturday}
                  onChange={(e) => setSettings({ ...settings, schedule_saturday: e.target.value })}
                  placeholder="Sáb: 8:00 AM - 4:00 PM"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="schedule_sunday">Domingo</Label>
                <Input
                  id="schedule_sunday"
                  value={settings.schedule_sunday}
                  onChange={(e) => setSettings({ ...settings, schedule_sunday: e.target.value })}
                  placeholder="Dom: Cerrado"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Acerca de Nosotros</CardTitle>
              <CardDescription>Texto descriptivo mostrado en el footer</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="about_text">Descripción</Label>
                <textarea
                  id="about_text"
                  value={settings.about_text}
                  onChange={(e) => setSettings({ ...settings, about_text: e.target.value })}
                  className="w-full min-h-[100px] px-3 py-2 rounded-md border border-input bg-background"
                  placeholder="Tu tienda de confianza para muebles y decoración del hogar."
                />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="flex items-center gap-4">
          <Button onClick={handleSave} disabled={isSaving}>
            <Save className="w-4 h-4 mr-2" />
            {isSaving ? "Guardando..." : "Guardar Cambios"}
          </Button>
          {message && <p className="text-sm text-muted-foreground">{message}</p>}
        </div>
      </div>
    </DashboardLayout>
  )
}
