const RESPONSE_SOURCE = "movivo-first-100";

type SubmissionResponse = {
  source?: string;
  requestId?: string;
  ok?: boolean;
  duplicate?: boolean;
  message?: string;
};

function hiddenField(name: string, value: unknown) {
  const input = document.createElement("input");
  input.type = "hidden";
  input.name = name;
  input.value = String(value ?? "");
  return input;
}

export function submitToGoogleSheets(
  endpoint: string,
  values: Record<string, unknown>,
) {
  return new Promise<{ duplicate: boolean }>((resolve, reject) => {
    const requestId = crypto.randomUUID();
    const frame = document.createElement("iframe");
    const form = document.createElement("form");
    const frameName = `movivo-registration-${requestId}`;
    let settled = false;

    frame.name = frameName;
    frame.title = "Envio do cadastro MOVIVO";
    frame.hidden = true;

    form.method = "post";
    form.action = endpoint;
    form.target = frameName;
    form.acceptCharset = "UTF-8";
    form.hidden = true;

    const payload = {
      ...values,
      request_id: requestId,
      site_origin: location.origin,
    };
    for (const [name, value] of Object.entries(payload)) {
      form.append(hiddenField(name, value));
    }

    const cleanup = () => {
      window.removeEventListener("message", onMessage);
      window.clearTimeout(timeout);
      form.remove();
      frame.remove();
    };
    const finish = (
      callback: () => void,
    ) => {
      if (settled) return;
      settled = true;
      cleanup();
      callback();
    };
    const onMessage = (event: MessageEvent<SubmissionResponse>) => {
      const response = event.data;
      if (
        !response ||
        response.source !== RESPONSE_SOURCE ||
        response.requestId !== requestId
      ) {
        return;
      }
      if (response.ok) {
        finish(() => resolve({ duplicate: !!response.duplicate }));
      } else {
        finish(() =>
          reject(
            new Error(
              response.message ||
                "Não conseguimos registrar agora. Tente novamente em alguns segundos.",
            ),
          ),
        );
      }
    };
    const timeout = window.setTimeout(
      () =>
        finish(() =>
          reject(
            new DOMException("O envio demorou mais que o esperado.", "TimeoutError"),
          ),
        ),
      20000,
    );

    window.addEventListener("message", onMessage);
    document.body.append(frame, form);
    form.submit();
  });
}
