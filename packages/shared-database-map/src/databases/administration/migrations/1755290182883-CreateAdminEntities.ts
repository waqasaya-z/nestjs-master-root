import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateAdminEntities1755290182883 implements MigrationInterface {
    name = 'CreateAdminEntities1755290182883'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TYPE "public"."admin_user_role_enum" AS ENUM('SUPER_ADMIN', 'ADMIN', 'MODERATOR', 'VIEWER')`);
        await queryRunner.query(`CREATE TYPE "public"."admin_user_status_enum" AS ENUM('ACTIVE', 'INACTIVE', 'SUSPENDED', 'PENDING')`);
        await queryRunner.query(`CREATE TABLE "admin_user" ("id" SERIAL NOT NULL, "name" character varying NOT NULL, "email" character varying NOT NULL, "password" character varying, "role" "public"."admin_user_role_enum" NOT NULL, "status" "public"."admin_user_status_enum" NOT NULL, CONSTRAINT "UQ_840ac5cd67be99efa5cd989bf9f" UNIQUE ("email"), CONSTRAINT "UQ_bc4d080cd9ceb50405c4ca74816" UNIQUE ("password"), CONSTRAINT "PK_a28028ba709cd7e5053a86857b4" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE TYPE "public"."admin_activity_log_action_enum" AS ENUM('USER_CREATED', 'USER_UPDATED', 'USER_DELETED', 'USER_ACTIVATED', 'USER_DEACTIVATED', 'ROLE_ASSIGNED', 'ROLE_REMOVED', 'PERMISSION_GRANTED', 'PERMISSION_REVOKED', 'LOGIN_SUCCESS', 'LOGIN_FAILED', 'PASSWORD_CHANGED', 'SETTINGS_UPDATED', 'DATA_EXPORTED', 'DATA_IMPORTED')`);
        await queryRunner.query(`CREATE TABLE "admin_activity_log" ("id" SERIAL NOT NULL, "action" "public"."admin_activity_log_action_enum" NOT NULL, "target_entity" character varying, "target_entity_id" integer, "details" text, "timestamp" TIMESTAMP NOT NULL DEFAULT now(), "admin_id" integer, CONSTRAINT "PK_40c01e852203c41a67f9a1a47a2" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "admin_activity_log" ADD CONSTRAINT "FK_095445b2d8ee884f727c14f6114" FOREIGN KEY ("admin_id") REFERENCES "admin_user"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "admin_activity_log" DROP CONSTRAINT "FK_095445b2d8ee884f727c14f6114"`);
        await queryRunner.query(`DROP TABLE "admin_activity_log"`);
        await queryRunner.query(`DROP TYPE "public"."admin_activity_log_action_enum"`);
        await queryRunner.query(`DROP TABLE "admin_user"`);
        await queryRunner.query(`DROP TYPE "public"."admin_user_status_enum"`);
        await queryRunner.query(`DROP TYPE "public"."admin_user_role_enum"`);
    }

}
