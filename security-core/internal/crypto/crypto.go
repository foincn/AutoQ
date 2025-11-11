package crypto

type Engine interface {
	Encrypt(plaintext []byte) ([]byte, error)
	Decrypt(ciphertext []byte) ([]byte, error)
	Sign(payload []byte) ([]byte, error)
	Verify(payload, signature []byte) error
}

var defaultEngine Engine = newAesEngine(make([]byte, 32))

func SetEngine(engine Engine) {
	defaultEngine = engine
}

func Encrypt(plaintext []byte) ([]byte, error) {
	return defaultEngine.Encrypt(plaintext)
}

func Decrypt(ciphertext []byte) ([]byte, error) {
	return defaultEngine.Decrypt(ciphertext)
}

func Sign(payload []byte) ([]byte, error) {
	return defaultEngine.Sign(payload)
}

func Verify(payload, signature []byte) error {
	return defaultEngine.Verify(payload, signature)
}
