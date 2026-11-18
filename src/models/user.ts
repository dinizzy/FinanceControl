import mongoose, { type InferSchemaType, type Model } from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Informe seu nome."],
      trim: true,
      minlength: [2, "O nome deve ter pelo menos 2 caracteres."],
      maxlength: [80, "O nome deve ter no máximo 80 caracteres."],
    },
    email: {
      type: String,
      required: [true, "Informe seu email."],
      // cria um índice único para impedir contas com o mesmo email.
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: [254, "O email é muito longo."],
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Informe um email válido."],
    },
    password: {
      type: String,
      required: [true, "Informe uma senha."],
      minlength: [8, "A senha deve ter pelo menos 8 caracteres."],
      // o hash só deve ser incluído quando a autenticação precisar compará-lo.
      select: false,
    },
  },
  { timestamps: true },
);

export type UserDocument = InferSchemaType<typeof userSchema>;

// reaproveita o model quando o Next.js recarrega os módulos em desenvolvimento.
export const User: Model<UserDocument> =
  (mongoose.models.User as Model<UserDocument> | undefined) ??
  mongoose.model<UserDocument>("User", userSchema);
