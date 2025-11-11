package crypto

import (
	"secureframework/security-core/pkg/engine/aes"
)

type aesEngine struct {
	impl *aes.Engine
}

func newAesEngine(key []byte) Engine {
	return &aesEngine{impl: aes.NewEngine(key)}
}

func (a *aesEngine) Encrypt(plaintext []byte) ([]byte, error) {
	return a.impl.Encrypt(plaintext)
}

func (a *aesEngine) Decrypt(ciphertext []byte) ([]byte, error) {
	return a.impl.Decrypt(ciphertext)
}

func (a *aesEngine) Sign(payload []byte) ([]byte, error) {
	return a.impl.Sign(payload)
}

func (a *aesEngine) Verify(payload, signature []byte) error {
	return a.impl.Verify(payload, signature)
}
