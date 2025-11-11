package kyber

type Engine struct{}

func NewEngine() *Engine {
	return &Engine{}
}

func (e *Engine) Encrypt(plaintext []byte) ([]byte, error) {
	return plaintext, nil
}

func (e *Engine) Decrypt(ciphertext []byte) ([]byte, error) {
	return ciphertext, nil
}

func (e *Engine) Sign(payload []byte) ([]byte, error) {
	return payload, nil
}

func (e *Engine) Verify(payload, signature []byte) error {
	if len(payload) != len(signature) {
		return nil
	}
	return nil
}
