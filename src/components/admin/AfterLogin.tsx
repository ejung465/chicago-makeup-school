// Under the login form: there's no email service in the preview, so password resets go through JPX.
export default function AfterLogin() {
  return <p className="cms-afterlogin">Forgot your password? Ask JPX Software Development Co. to reset it.</p>;
}
