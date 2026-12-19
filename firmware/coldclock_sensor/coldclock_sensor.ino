// ColdClock USB temperature sensor.
//
// Hardware: Seeed XIAO ESP32-C3 + DS18B20 temperature probe.
//   DS18B20 VDD -> 3V3, GND -> GND, DATA -> D2 (GPIO4),
//   and a 4.7 kOhm resistor between DATA and 3V3 (the probe needs it to talk).
// Arduino IDE: board "XIAO_ESP32C3" (esp32 board package), Tools > "USB CDC On Boot: Enabled"
// so the text goes over the USB cable. Libraries: OneWire, DallasTemperature.
//
// What it does: every 10 seconds it measures the temperature and sends one line of JSON at
// 115200 baud, which ColdClock (js/sensor.js) reads in Chrome or Edge:
//   {"tempF":63.4,"ok":true}
//   {"ok":false,"error":"no sensor"}      (probe missing or wiring loose)

#include <OneWire.h>
#include <DallasTemperature.h>

const int DATA_PIN = D2;                 // GPIO4 on the XIAO ESP32-C3
const unsigned long EVERY_MS = 10000;    // one reading every 10 s

OneWire oneWire(DATA_PIN);
DallasTemperature probe(&oneWire);
unsigned long lastMs = 0;
bool first = true;

void setup() {
  Serial.begin(115200);
  probe.begin();
  probe.setResolution(12);               // 0.0625 °C steps
}

void loop() {
  unsigned long now = millis();
  if (!first && now - lastMs < EVERY_MS) return;   // subtraction stays correct when millis() wraps
  first = false;
  lastMs = now;

  probe.requestTemperatures();           // waits up to 750 ms at 12-bit resolution
  float f = probe.getTempFByIndex(0);
  // DEVICE_DISCONNECTED_F: no probe answered. 185 °F (85 °C) is the probe's power-on value,
  // which means the reading didn't finish; ColdClock ignores it too.
  if (f == DEVICE_DISCONNECTED_F || probe.getDeviceCount() == 0) {
    Serial.println("{\"ok\":false,\"error\":\"no sensor\"}");
    probe.begin();                       // look again, in case it was just plugged back in
    return;
  }
  Serial.print("{\"tempF\":");
  Serial.print(f, 1);
  Serial.println(",\"ok\":true}");
}
