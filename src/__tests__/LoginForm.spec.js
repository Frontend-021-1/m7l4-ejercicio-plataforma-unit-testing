import { mount } from '@vue/test-utils';
import LoginForm from '@/components/LoginForm.vue';

describe('LoginForm', () => {
  // Helper para montar componente
  const createWrapper = () => mount(LoginForm);

  // Helpers para selectores del DOM
  const findEmailInput = (wrapper) => wrapper.get('#email');
  const findPasswordInput = (wrapper) => wrapper.get('#password');
  const findSubmitButton = (wrapper) => wrapper.get('[data-test="submit-btn"]');
  const findEmailErrorElement = (wrapper) =>
    wrapper.get('[data-test="error-email"]');
  const findPasswordErrorElement = (wrapper) =>
    wrapper.get('[data-test="error-password"]');
  const findFormElement = (wrapper) => wrapper.get('[data-test="login-form"]');

  it('se monta y renderiza correctamente', () => {
    const wrapper = createWrapper();

    expect(wrapper.text()).toContain('Login');
  });

  it('renderiza input de email, password y botón submit', () => {
    const wrapper = createWrapper();

    expect(findEmailInput(wrapper).exists()).toBe(true);
    expect(findPasswordInput(wrapper).exists()).toBe(true);
    expect(findSubmitButton(wrapper).exists()).toBe(true);

    expect(findSubmitButton(wrapper).text()).toBe('Ingresar'); // para validar que texto del botón sea 'Ingresar'

    expect(findSubmitButton(wrapper).element.disabled).toBe(true); // esperar que el botón esté deshabilitado por defecto
  });

  it('habilita boton submit cuando los datos son válidos', async () => {
    const wrapper = createWrapper();

    // Ingresando datos inválidos...
    await wrapper.get('#email').setValue('emailincorrecto');
    await findPasswordInput(wrapper).setValue('');
    // por defecto el botón está deshabilitado
    expect(findSubmitButton(wrapper).element.disabled).toBe(true);

    // Ingresando datos válidos...
    await wrapper.get('#email').setValue('juan@mail.com');
    await findPasswordInput(wrapper).setValue('123456');

    expect(findSubmitButton(wrapper).element.disabled).toBe(false);
  });
  it('muestra mensaje de error cuando se ingresa un email inválido', async () => {
    const wrapper = createWrapper();

    await findEmailInput(wrapper).setValue('mailInvalido');
    await findPasswordInput(wrapper).setValue('password');

    expect(findEmailErrorElement(wrapper).text()).toBe('Email inválido');
  });

  it('muestra mensaje de error cuando se ingresa una contraseña inválida', async () => {
    const wrapper = createWrapper();

    await findEmailInput(wrapper).setValue('mail@mail.com');
    await findPasswordInput(wrapper).setValue('123'); // password deberia tener 6 caracteres o mas

    expect(findPasswordErrorElement(wrapper).text()).toBe(
      'Contraseña inválida',
    );
  });

  it('limpia email (trim) al hacer submit', async () => {
    const wrapper = createWrapper();
    const emailSinFormato = '         juan@mail.com           ';

    await findEmailInput(wrapper).setValue(emailSinFormato);
    await findPasswordInput(wrapper).setValue('password');

    // gatillar evento submit en el form
    await findFormElement(wrapper).trigger('submit');

    // Al enviar formulario (submit) se limpia la contraseña y el email queda escrito en el form
    expect(wrapper.emitted('submit')).toHaveLength(1);
    expect(wrapper.emitted('submit')[0][0]).toEqual({
      email: emailSinFormato.trim(),
      password: 'password',
    });
  });

  it('solamente limpia la contraseña después del emit', async () => {
    const wrapper = createWrapper();

    await findEmailInput(wrapper).setValue('juan@mail.com');
    await findPasswordInput(wrapper).setValue('password');

    await findFormElement(wrapper).trigger('submit');

    expect(findPasswordInput(wrapper).element.value).toBe('');
    expect(findEmailInput(wrapper).element.value).toBe('juan@mail.com');
  });
});
